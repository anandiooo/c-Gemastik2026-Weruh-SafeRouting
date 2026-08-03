from __future__ import annotations

import hashlib
import json
from datetime import datetime, timedelta, timezone
from typing import Annotated
from urllib.parse import quote

from fastapi import APIRouter, Depends, File, Header, Query, Response, UploadFile
from fastapi.responses import FileResponse
from sqlalchemy import func, or_, select, text
from sqlalchemy.orm import selectinload

from app.api.deps import CurrentUser, DbSession, aware, require_roles
from app.core.config import get_settings
from app.core.errors import app_error
from app.core.security import create_token, decode_token, token_digest, verify_password, hash_password
from app.models.entities import (
    Alert,
    AuditRecord,
    Incident,
    IncidentEvidence,
    IncidentValidationHistory,
    NotificationPreference,
    Profile,
    RefreshToken,
    Report,
    ReportStatusHistory,
    RiskCell,
    RouteCandidateRecord,
    RouteRequest as RouteRequestRecord,
    User,
    utcnow,
)
from app.schemas.api import (
    AlertResponse,
    AuthResponse,
    ForgotPasswordRequest,
    HealthResponse,
    IncidentResponse,
    LoginRequest,
    LogoutRequest,
    ModerationRequest,
    NotificationPreferenceResponse,
    NotificationPreferenceUpdate,
    ProfileResponse,
    ProfileUpdate,
    RefreshRequest,
    RegisterRequest,
    ReportCreate,
    ReportResponse,
    ReportUpdate,
    RiskCellResponse,
    RouteRequest,
    RouteResponse,
    SignedMediaResponse,
)
from app.services.risk import RISK_METHOD_VERSION, haversine, rank_routes, risk_level
from app.services.routing import get_routing_provider
from app.services.serializers import alert_payload, incident_payload, profile_payload, report_payload, risk_cell_payload
from app.services.storage import storage_provider


router = APIRouter()


def _session(db: DbSession, user: User) -> dict:
    settings = get_settings()
    access, expires_at = create_token(user.id, "access", timedelta(minutes=settings.access_token_minutes), role=user.role)
    refresh, refresh_expires = create_token(user.id, "refresh", timedelta(days=settings.refresh_token_days))
    db.add(RefreshToken(user_id=user.id, token_hash=token_digest(refresh), expires_at=refresh_expires))
    db.commit()
    return {"accessToken": access, "refreshToken": refresh, "expiresAt": expires_at}


def _profile_with_counts(db: DbSession, user: User) -> dict:
    report_count = db.scalar(select(func.count(Report.id)).where(Report.user_id == user.id, Report.deleted_at.is_(None))) or 0
    verified_count = db.scalar(select(func.count(Report.id)).where(Report.user_id == user.id, Report.status == "verified")) or 0
    alert_count = db.scalar(select(func.count(Alert.id)).where(Alert.user_id == user.id, Alert.dismissed_at.is_(None))) or 0
    return profile_payload(user, report_count=report_count, verified_count=verified_count, alert_count=alert_count)


@router.get("/health", response_model=HealthResponse, tags=["system"])
def health() -> dict:
    return {"status": "ok", "version": "1.0.0", "details": {"riskMethod": RISK_METHOD_VERSION}}


@router.get("/ready", response_model=HealthResponse, tags=["system"])
def ready(db: DbSession) -> dict:
    db.execute(text("SELECT 1"))
    storage_provider.root.mkdir(parents=True, exist_ok=True)
    return {"status": "ready", "version": "1.0.0", "details": {"database": "ok", "privateStorage": "ok"}}


@router.post("/auth/register", response_model=AuthResponse, status_code=201, tags=["auth"])
def register(payload: RegisterRequest, db: DbSession) -> dict:
    if db.scalar(select(User).where(func.lower(User.email) == payload.email.lower())):
        raise app_error("CONFLICT", status_code=409, message="Email tersebut sudah terdaftar.")
    user = User(email=payload.email.lower(), password_hash=hash_password(payload.password), role="user")
    user.profile = Profile(full_name=payload.full_name, verified=False)
    db.add(user)
    db.flush()
    db.add(NotificationPreference(user_id=user.id, categories=["begal", "tawuran", "theft", "harassment", "suspicious_activity", "other"]))
    db.add(AuditRecord(actor_id=user.id, action="auth.register", entity_type="user", entity_id=user.id))
    db.commit()
    db.refresh(user)
    return {"session": _session(db, user), "profile": _profile_with_counts(db, user)}


@router.post("/auth/login", response_model=AuthResponse, tags=["auth"])
def login(payload: LoginRequest, db: DbSession) -> dict:
    user = db.scalar(select(User).where(func.lower(User.email) == payload.email.lower()))
    if not user or not verify_password(payload.password, user.password_hash) or not user.is_active:
        raise app_error("UNAUTHORIZED", status_code=401, message="Email atau kata sandi tidak cocok.")
    db.add(AuditRecord(actor_id=user.id, action="auth.login", entity_type="user", entity_id=user.id))
    db.commit()
    return {"session": _session(db, user), "profile": _profile_with_counts(db, user)}


@router.post("/auth/forgot-password", status_code=202, tags=["auth"])
def forgot_password(payload: ForgotPasswordRequest, db: DbSession) -> dict:
    # Deliberately identical response for registered and unknown addresses.
    user = db.scalar(select(User).where(func.lower(User.email) == payload.email.strip().lower()))
    if user:
        db.add(AuditRecord(actor_id=user.id, action="auth.password_reset_requested", entity_type="user", entity_id=user.id))
        db.commit()
    return {"message": "Jika email terdaftar, petunjuk pemulihan akan dikirim."}


@router.post("/auth/refresh", response_model=AuthResponse, tags=["auth"])
def refresh(payload: RefreshRequest, db: DbSession) -> dict:
    claims = decode_token(payload.refresh_token, "refresh")
    record = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == token_digest(payload.refresh_token)))
    if not record or record.revoked_at or aware(record.expires_at) <= datetime.now(timezone.utc):
        raise app_error("UNAUTHORIZED", status_code=401)
    user = db.get(User, claims["sub"])
    if not user or not user.is_active:
        raise app_error("UNAUTHORIZED", status_code=401)
    record.revoked_at = utcnow()
    db.commit()
    return {"session": _session(db, user), "profile": _profile_with_counts(db, user)}


@router.post("/auth/logout", status_code=204, tags=["auth"])
def logout(payload: LogoutRequest, db: DbSession, user: CurrentUser) -> Response:
    if payload.refresh_token:
        record = db.scalar(select(RefreshToken).where(RefreshToken.token_hash == token_digest(payload.refresh_token), RefreshToken.user_id == user.id))
        if record:
            record.revoked_at = utcnow()
    db.add(AuditRecord(actor_id=user.id, action="auth.logout", entity_type="user", entity_id=user.id))
    db.commit()
    return Response(status_code=204)


@router.get("/incidents/nearby", response_model=list[IncidentResponse], tags=["incidents"])
def nearby_incidents(
    db: DbSession,
    latitude: float = Query(ge=-90, le=90),
    longitude: float = Query(ge=-180, le=180),
    radius_meters: int = Query(default=1500, ge=100, le=20_000),
    limit: int = Query(default=50, ge=1, le=100),
) -> list[dict]:
    now = utcnow()
    incidents = db.scalars(select(Incident).options(selectinload(Incident.evidence)).where(Incident.deleted_at.is_(None), Incident.validation_status.in_(["pending", "review", "verified"]), or_(Incident.expires_at.is_(None), Incident.expires_at > now)).order_by(Incident.event_time.desc())).all()
    center = {"latitude": latitude, "longitude": longitude}
    with_distance = [(incident, haversine(center, {"latitude": incident.latitude, "longitude": incident.longitude})) for incident in incidents]
    return [incident_payload(item, distance_meters=distance) for item, distance in sorted(with_distance, key=lambda pair: pair[1]) if distance <= radius_meters][:limit]


@router.get("/incidents", response_model=list[IncidentResponse], tags=["incidents"])
def list_incidents(
    response: Response,
    db: DbSession,
    category: str | None = None,
    status: str | None = None,
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=50, ge=1, le=100),
) -> list[dict]:
    query = select(Incident).options(selectinload(Incident.evidence)).where(Incident.deleted_at.is_(None), Incident.validation_status.notin_(["rejected", "expired"]))
    if category:
        query = query.where(Incident.category == category)
    if status:
        query = query.where(Incident.validation_status == status)
    total = db.scalar(select(func.count()).select_from(query.subquery())) or 0
    response.headers["X-Total-Count"] = str(total)
    response.headers["X-Offset"] = str(offset)
    return [incident_payload(item) for item in db.scalars(query.order_by(Incident.event_time.desc()).offset(offset).limit(limit)).all()]


@router.get("/incidents/{incident_id}", response_model=IncidentResponse, tags=["incidents"])
def get_incident(incident_id: str, db: DbSession) -> dict:
    incident = db.scalar(select(Incident).options(selectinload(Incident.evidence)).where(Incident.id == incident_id, Incident.deleted_at.is_(None)))
    if not incident or incident.validation_status == "rejected":
        raise app_error("NOT_FOUND", status_code=404)
    return incident_payload(incident)


@router.post("/incidents/{incident_id}/feedback", status_code=202, tags=["incidents"])
def incident_feedback(incident_id: str, payload: dict, db: DbSession, user: CurrentUser) -> dict:
    if not db.get(Incident, incident_id):
        raise app_error("NOT_FOUND", status_code=404)
    reason = str(payload.get("reason", "")).strip()
    if len(reason) < 5:
        raise app_error("VALIDATION_ERROR", message="Tuliskan alasan singkat agar dapat ditinjau.")
    db.add(AuditRecord(actor_id=user.id, action="incident.feedback", entity_type="incident", entity_id=incident_id, metadata_json={"reason": reason[:500]}))
    db.commit()
    return {"message": "Masukan diterima untuk ditinjau moderator."}


@router.get("/risk/cells", response_model=list[RiskCellResponse], tags=["risk"])
def list_risk_cells(db: DbSession) -> list[dict]:
    return [risk_cell_payload(cell) for cell in db.scalars(select(RiskCell).order_by(RiskCell.final_risk.desc())).all()]


@router.post("/routes/recommend", response_model=RouteResponse, tags=["routes"])
def recommend_route(payload: RouteRequest, db: DbSession, user: CurrentUser) -> dict:
    origin = payload.origin.model_dump()
    destination = payload.destination.model_dump()
    raw = get_routing_provider().get_routes(origin, destination)
    now = utcnow()
    incidents = db.scalars(select(Incident).where(Incident.deleted_at.is_(None), Incident.validation_status.in_(["pending", "review", "verified"]), or_(Incident.expires_at.is_(None), Incident.expires_at > now))).all()
    cells = db.scalars(select(RiskCell)).all()
    ranked = rank_routes(raw, list(incidents), list(cells), payload.preference)
    request_record = RouteRequestRecord(
        user_id=user.id, origin_latitude=origin["latitude"], origin_longitude=origin["longitude"],
        destination_latitude=destination["latitude"], destination_longitude=destination["longitude"],
        preference=payload.preference, provider=get_settings().routing_provider, method_version=RISK_METHOD_VERSION,
    )
    db.add(request_record)
    db.flush()
    for item in ranked:
        db.add(RouteCandidateRecord(
            route_request_id=request_record.id, provider_route_id=item["id"], name=item["name"], preference=item["preference"],
            coordinates=item["coordinates"], distance_meters=item["distanceMeters"], duration_seconds=item["durationSeconds"],
            risk_score=item["riskScore"], maximum_segment_risk=item["maximumSegmentRisk"], generalized_cost=item["generalizedCost"], explanation=item["explanation"],
        ))
    db.commit()
    recommended = next(item["id"] for item in ranked if item["recommended"])
    return {
        "routes": ranked,
        "recommendedRouteId": recommended,
        "generatedAt": now,
        "expiresAt": now + timedelta(minutes=10),
        "methodVersion": RISK_METHOD_VERSION,
        "disclaimer": "Estimasi risiko bersifat relatif, bergantung pada data tersedia, dan bukan jaminan keselamatan.",
    }


def _owned_report(db: DbSession, user: User, report_id: str) -> Report:
    report = db.scalar(select(Report).options(selectinload(Report.history), selectinload(Report.evidence)).where(Report.user_id == user.id, or_(Report.id == report_id, Report.public_id == report_id), Report.deleted_at.is_(None)))
    if not report:
        raise app_error("NOT_FOUND", status_code=404)
    return report


@router.post("/reports", response_model=ReportResponse, status_code=201, tags=["reports"])
def create_report(
    payload: ReportCreate,
    db: DbSession,
    user: CurrentUser,
    idempotency_key: Annotated[str | None, Header(alias="Idempotency-Key")] = None,
) -> dict:
    stable = json.dumps(payload.model_dump(mode="json"), sort_keys=True)
    key = idempotency_key or hashlib.sha256(stable.encode()).hexdigest()
    existing = db.scalar(select(Report).options(selectinload(Report.history), selectinload(Report.evidence)).where(Report.user_id == user.id, Report.idempotency_key == key))
    if existing:
        return report_payload(existing)
    event_at = datetime.combine(payload.event_date, payload.event_time, tzinfo=timezone(timedelta(hours=7))).astimezone(timezone.utc)
    report = Report(
        public_id=f"RSP-{utcnow():%Y}-{(db.scalar(select(func.count(Report.id))) or 0) + 1:06d}", user_id=user.id, idempotency_key=key,
        category=payload.category, category_label=payload.category_label, event_status=payload.event_status, event_time=event_at,
        description=payload.description, severity=payload.severity, latitude=payload.coordinate.latitude, longitude=payload.coordinate.longitude,
        address=payload.address, additional_information=payload.additional_information, is_anonymous=payload.is_anonymous,
        accuracy_confirmed=payload.accuracy_confirmed, status="pending",
    )
    db.add(report)
    db.flush()
    db.add(ReportStatusHistory(report_id=report.id, status="pending", actor_id=user.id, actor_label="Pelapor", reason="Laporan dibuat dan menunggu validasi."))
    db.add(AuditRecord(actor_id=user.id, action="report.create", entity_type="report", entity_id=report.id))
    db.commit()
    return report_payload(_owned_report(db, user, report.id))


@router.get("/reports/me", response_model=list[ReportResponse], tags=["reports"])
def list_my_reports(
    response: Response,
    db: DbSession,
    user: CurrentUser,
    status: str | None = None,
    search: str | None = None,
    offset: int = Query(default=0, ge=0),
    limit: int = Query(default=20, ge=1, le=100),
) -> list[dict]:
    query = select(Report).options(selectinload(Report.history), selectinload(Report.evidence)).where(Report.user_id == user.id, Report.deleted_at.is_(None))
    if status:
        query = query.where(Report.status == status)
    if search:
        query = query.where(or_(Report.public_id.ilike(f"%{search}%"), Report.description.ilike(f"%{search}%"), Report.address.ilike(f"%{search}%")))
    total = db.scalar(select(func.count()).select_from(query.subquery())) or 0
    response.headers["X-Total-Count"] = str(total)
    return [report_payload(item) for item in db.scalars(query.order_by(Report.created_at.desc()).offset(offset).limit(limit)).all()]


@router.get("/reports/me/{report_id}", response_model=ReportResponse, tags=["reports"])
def get_my_report(report_id: str, db: DbSession, user: CurrentUser) -> dict:
    return report_payload(_owned_report(db, user, report_id))


@router.patch("/reports/me/{report_id}", response_model=ReportResponse, tags=["reports"])
def update_my_report(report_id: str, payload: ReportUpdate, db: DbSession, user: CurrentUser) -> dict:
    report = _owned_report(db, user, report_id)
    if report.status != "pending":
        raise app_error("CONFLICT", status_code=409, message="Hanya laporan yang menunggu validasi dapat diubah.")
    patch = payload.model_dump(exclude_unset=True)
    coordinate = patch.pop("coordinate", None)
    for key, value in patch.items():
        setattr(report, key, value)
    if coordinate:
        report.latitude, report.longitude = coordinate["latitude"], coordinate["longitude"]
    db.add(ReportStatusHistory(report_id=report.id, status="pending", actor_id=user.id, actor_label="Pelapor", reason="Isi laporan diperbarui."))
    db.add(AuditRecord(actor_id=user.id, action="report.update", entity_type="report", entity_id=report.id))
    db.commit()
    return report_payload(_owned_report(db, user, report.id))


@router.post("/reports/me/{report_id}/cancel", response_model=ReportResponse, tags=["reports"])
def cancel_my_report(report_id: str, db: DbSession, user: CurrentUser) -> dict:
    report = _owned_report(db, user, report_id)
    if report.status != "pending":
        raise app_error("CONFLICT", status_code=409, message="Hanya laporan yang menunggu validasi dapat dibatalkan.")
    for evidence in list(report.evidence):
        storage_provider.delete(evidence.object_key)
        db.delete(evidence)
    report.status = "cancelled"
    report.cancelled_at = utcnow()
    db.add(ReportStatusHistory(report_id=report.id, status="cancelled", actor_id=user.id, actor_label="Pelapor", reason="Laporan dibatalkan oleh pelapor."))
    db.add(AuditRecord(actor_id=user.id, action="report.cancel", entity_type="report", entity_id=report.id))
    db.commit()
    return report_payload(_owned_report(db, user, report.id))


@router.post("/reports/me/{report_id}/evidence", status_code=201, tags=["reports", "media"])
async def upload_evidence(report_id: str, db: DbSession, user: CurrentUser, file: UploadFile = File(...)) -> dict:
    report = _owned_report(db, user, report_id)
    if report.status != "pending":
        raise app_error("CONFLICT", status_code=409, message="Bukti hanya dapat ditambah saat laporan menunggu validasi.")
    if len(report.evidence) >= 5:
        raise app_error("VALIDATION_ERROR", message="Maksimal lima bukti per laporan.")
    stored = await storage_provider.save(file)
    evidence = IncidentEvidence(
        report_id=report.id, object_key=stored.object_key, original_filename=file.filename, media_type=stored.media_type,
        mime_type=stored.mime_type, size_bytes=stored.size_bytes, sha256=stored.sha256,
    )
    try:
        db.add(evidence)
        db.add(AuditRecord(actor_id=user.id, action="evidence.upload", entity_type="report", entity_id=report.id, metadata_json={"mediaType": stored.media_type, "sizeBytes": stored.size_bytes}))
        db.commit()
        db.refresh(evidence)
    except Exception:
        db.rollback()
        storage_provider.delete(stored.object_key)
        raise
    return {"id": evidence.id, "uri": f"/media/{evidence.id}/signed", "type": evidence.media_type, "fileName": evidence.original_filename, "progress": 100, "status": "ready"}


def _authorized_evidence(db: DbSession, user: User, evidence_id: str) -> IncidentEvidence:
    evidence = db.get(IncidentEvidence, evidence_id)
    if not evidence:
        raise app_error("NOT_FOUND", status_code=404)
    owns_report = evidence.report_id and db.scalar(select(Report.id).where(Report.id == evidence.report_id, Report.user_id == user.id))
    verified_incident = evidence.incident_id and db.scalar(select(Incident.id).where(Incident.id == evidence.incident_id, Incident.validation_status == "verified"))
    if not owns_report and not verified_incident and user.role not in {"moderator", "admin"}:
        raise app_error("FORBIDDEN", status_code=403)
    return evidence


@router.get("/media/{evidence_id}/signed", response_model=SignedMediaResponse, tags=["media"])
def signed_media(evidence_id: str, db: DbSession, user: CurrentUser) -> dict:
    _authorized_evidence(db, user, evidence_id)
    token, expires_at = create_token(evidence_id, "media", timedelta(minutes=5))
    url = f"{get_settings().public_base_url.rstrip('/')}/media/{evidence_id}/content?token={quote(token)}"
    db.add(AuditRecord(actor_id=user.id, action="evidence.signed_access", entity_type="evidence", entity_id=evidence_id))
    db.commit()
    return {"url": url, "expiresAt": expires_at}


@router.get("/media/{evidence_id}/content", include_in_schema=False)
def media_content(evidence_id: str, token: str, db: DbSession) -> FileResponse:
    claims = decode_token(token, "media")
    if claims["sub"] != evidence_id:
        raise app_error("UNAUTHORIZED", status_code=401)
    evidence = db.get(IncidentEvidence, evidence_id)
    if not evidence:
        raise app_error("NOT_FOUND", status_code=404)
    return FileResponse(storage_provider.path_for(evidence.object_key), media_type=evidence.mime_type, filename=evidence.original_filename or f"evidence-{evidence.id}")


@router.get("/alerts", response_model=list[AlertResponse], tags=["alerts"])
def list_alerts(response: Response, db: DbSession, user: CurrentUser, unread: bool = False, offset: int = 0, limit: int = Query(default=50, ge=1, le=100)) -> list[dict]:
    query = select(Alert).where(Alert.user_id == user.id, Alert.dismissed_at.is_(None), Alert.expires_at > utcnow())
    if unread:
        query = query.where(Alert.read_at.is_(None))
    total = db.scalar(select(func.count()).select_from(query.subquery())) or 0
    response.headers["X-Total-Count"] = str(total)
    return [alert_payload(item) for item in db.scalars(query.order_by(Alert.created_at.desc()).offset(offset).limit(limit)).all()]


@router.get("/alerts/{alert_id}", response_model=AlertResponse, tags=["alerts"])
def get_alert(alert_id: str, db: DbSession, user: CurrentUser) -> dict:
    alert = db.scalar(select(Alert).where(Alert.id == alert_id, Alert.user_id == user.id, Alert.dismissed_at.is_(None)))
    if not alert:
        raise app_error("NOT_FOUND", status_code=404)
    return alert_payload(alert)


@router.post("/alerts/{alert_id}/read", status_code=204, tags=["alerts"])
def mark_alert_read(alert_id: str, db: DbSession, user: CurrentUser) -> Response:
    alert = db.scalar(select(Alert).where(Alert.id == alert_id, Alert.user_id == user.id))
    if not alert:
        raise app_error("NOT_FOUND", status_code=404)
    alert.read_at = utcnow()
    db.commit()
    return Response(status_code=204)


@router.post("/alerts/read-all", status_code=204, tags=["alerts"])
def mark_all_alerts_read(db: DbSession, user: CurrentUser) -> Response:
    for alert in db.scalars(select(Alert).where(Alert.user_id == user.id, Alert.read_at.is_(None))).all():
        alert.read_at = utcnow()
    db.commit()
    return Response(status_code=204)


@router.post("/alerts/{alert_id}/dismiss", status_code=204, tags=["alerts"])
def dismiss_alert(alert_id: str, db: DbSession, user: CurrentUser) -> Response:
    alert = db.scalar(select(Alert).where(Alert.id == alert_id, Alert.user_id == user.id))
    if not alert:
        raise app_error("NOT_FOUND", status_code=404)
    alert.dismissed_at = utcnow()
    db.commit()
    return Response(status_code=204)


@router.get("/profile", response_model=ProfileResponse, tags=["profile"])
def get_profile(db: DbSession, user: CurrentUser) -> dict:
    return _profile_with_counts(db, user)


@router.patch("/profile", response_model=ProfileResponse, tags=["profile"])
def update_profile(payload: ProfileUpdate, db: DbSession, user: CurrentUser) -> dict:
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(user.profile, key, value)
    db.add(AuditRecord(actor_id=user.id, action="profile.update", entity_type="profile", entity_id=user.id))
    db.commit()
    return _profile_with_counts(db, user)


def _preferences(db: DbSession, user: User) -> NotificationPreference:
    preferences = db.get(NotificationPreference, user.id)
    if not preferences:
        preferences = NotificationPreference(user_id=user.id, categories=["begal", "tawuran", "theft", "harassment", "suspicious_activity", "other"])
        db.add(preferences)
        db.commit()
        db.refresh(preferences)
    return preferences


def _preference_payload(value: NotificationPreference) -> dict:
    return {
        "masterEnabled": value.master_enabled, "criticalEvents": value.critical_events, "nearbyIncidents": value.nearby_incidents,
        "reportStatus": value.report_status, "routeRiskChanges": value.route_risk_changes, "categories": value.categories,
        "radiusMeters": value.radius_meters, "quietHoursEnabled": value.quiet_hours_enabled, "quietHoursStart": value.quiet_hours_start,
        "quietHoursEnd": value.quiet_hours_end, "devicePermission": "unknown",
    }


@router.get("/settings/notifications", response_model=NotificationPreferenceResponse, tags=["settings"])
def get_notification_settings(db: DbSession, user: CurrentUser) -> dict:
    return _preference_payload(_preferences(db, user))


@router.patch("/settings/notifications", response_model=NotificationPreferenceResponse, tags=["settings"])
def update_notification_settings(payload: NotificationPreferenceUpdate, db: DbSession, user: CurrentUser) -> dict:
    preferences = _preferences(db, user)
    for key, value in payload.model_dump(exclude_unset=True).items():
        setattr(preferences, key, value)
    db.add(AuditRecord(actor_id=user.id, action="settings.notifications.update", entity_type="notification_preference", entity_id=user.id))
    db.commit()
    return _preference_payload(preferences)


@router.post("/moderation/reports/{report_id}/status", response_model=ReportResponse, tags=["moderation"])
def moderate_report(
    report_id: str,
    payload: ModerationRequest,
    db: DbSession,
    moderator: Annotated[User, Depends(require_roles("moderator", "admin"))],
) -> dict:
    report = db.scalar(select(Report).options(selectinload(Report.history), selectinload(Report.evidence)).where(or_(Report.id == report_id, Report.public_id == report_id)))
    if not report:
        raise app_error("NOT_FOUND", status_code=404)
    if report.status == "cancelled":
        raise app_error("CONFLICT", status_code=409, message="Laporan yang dibatalkan tidak dapat dimoderasi.")
    report.status = payload.status
    report.moderator_message = payload.reason
    db.add(ReportStatusHistory(report_id=report.id, status=payload.status, actor_id=moderator.id, actor_label="Moderator WERUH", reason=payload.reason))
    if payload.status == "verified":
        reporter = db.get(User, report.user_id)
        confidence = payload.confidence if payload.confidence is not None else min(0.95, 0.62 + len(report.evidence) * 0.08 + (0.08 if reporter and reporter.profile.verified else 0))
        incident = Incident(
            category=report.category, title=f"Laporan terverifikasi: {report.category_label}", description=report.description, source_type="citizen",
            latitude=report.latitude, longitude=report.longitude, address=report.address, event_time=report.event_time, received_time=report.created_at,
            severity=report.severity, confidence=confidence, validation_status="verified", reporter_name=None if report.is_anonymous else reporter.profile.full_name,
            is_anonymous=report.is_anonymous, expires_at=utcnow() + timedelta(hours=6 if report.event_status == "active" else 12), confirmations=1,
            created_by_id=report.user_id,
        )
        db.add(incident)
        db.flush()
        db.add(IncidentValidationHistory(incident_id=incident.id, status="verified", actor_id=moderator.id, reason=payload.reason))
        for evidence in report.evidence:
            evidence.incident_id = incident.id
        for recipient in db.scalars(select(User).where(User.is_active.is_(True))).all():
            pref = _preferences(db, recipient)
            if not pref.master_enabled or report.category not in pref.categories:
                continue
            if not db.scalar(select(Alert.id).where(Alert.user_id == recipient.id, Alert.incident_id == incident.id)):
                db.add(Alert(
                    user_id=recipient.id, incident_id=incident.id, category=incident.category, title=f"Potensi risiko: {report.category_label}",
                    body="Ada laporan terverifikasi. Informasi dapat berubah; disarankan menghindari area bila rute alternatif tersedia.",
                    latitude=incident.latitude, longitude=incident.longitude, distance_meters=0,
                    recommended_action="Bandingkan alternatif rute sebelum melanjutkan perjalanan.", risk=risk_level(incident.severity * incident.confidence * 20),
                    expires_at=incident.expires_at, delivered_at=utcnow(),
                ))
    db.add(AuditRecord(actor_id=moderator.id, action=f"report.{payload.status}", entity_type="report", entity_id=report.id, metadata_json={"reason": payload.reason}))
    db.commit()
    owner = db.get(User, report.user_id)
    return report_payload(_owned_report(db, owner, report.id))
