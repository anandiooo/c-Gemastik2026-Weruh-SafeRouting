from __future__ import annotations

from datetime import datetime, timezone

from app.models.entities import Alert, Incident, Report, RiskCell, User
from app.services.risk import risk_level


CATEGORY_LABELS = {
    "begal": "Begal atau perampasan",
    "tawuran": "Tawuran",
    "theft": "Pencurian",
    "harassment": "Pelecehan",
    "suspicious_activity": "Aktivitas mencurigakan",
    "other": "Lainnya",
}


def profile_payload(user: User, *, report_count: int = 0, verified_count: int = 0, alert_count: int = 0) -> dict:
    profile = user.profile
    return {
        "id": user.id,
        "fullName": profile.full_name,
        "email": user.email,
        "avatarUri": profile.avatar_uri,
        "verified": profile.verified,
        "reportCount": report_count,
        "verifiedReportCount": verified_count,
        "alertCount": alert_count,
    }


def incident_payload(incident: Incident, *, distance_meters: float | None = None) -> dict:
    label = CATEGORY_LABELS.get(incident.category, "Lainnya")
    evidence = [f"/media/{item.id}/signed" for item in incident.evidence]
    score = incident.severity * incident.confidence * 20
    return {
        "id": incident.id,
        "category": incident.category,
        "categoryLabel": label,
        "title": incident.title,
        "description": incident.description,
        "sourceType": incident.source_type,
        "coordinate": {"latitude": incident.latitude, "longitude": incident.longitude},
        "address": incident.address,
        "eventTime": incident.event_time,
        "publishedTime": incident.published_time,
        "receivedTime": incident.received_time,
        "severity": incident.severity,
        "confidence": incident.confidence,
        "validationStatus": incident.validation_status,
        "evidenceUrls": evidence,
        "reporterName": None if incident.is_anonymous else incident.reporter_name,
        "isAnonymous": incident.is_anonymous,
        "expiresAt": incident.expires_at,
        "confirmations": incident.confirmations,
        "risk": risk_level(score),
        "location": incident.address,
        "timeLabel": incident.event_time.isoformat(),
        "status": incident.validation_status,
        "latitude": incident.latitude,
        "longitude": incident.longitude,
        "distanceMeters": distance_meters,
    }


def risk_cell_payload(cell: RiskCell) -> dict:
    return {
        "id": cell.id,
        "center": {"latitude": cell.latitude, "longitude": cell.longitude},
        "radiusMeters": cell.radius_meters,
        "historicalRisk": cell.historical_risk,
        "liveRisk": cell.live_risk,
        "cctvRisk": cell.cctv_risk,
        "finalRisk": cell.final_risk,
        "level": cell.level,
        "updatedAt": cell.updated_at,
    }


def report_payload(report: Report) -> dict:
    history = [
        {
            "status": item.status,
            "label": item.reason or f"Status laporan: {item.status}",
            "timestamp": item.created_at,
            "note": item.reason,
            "actor": item.actor_label,
        }
        for item in report.history
    ]
    evidence = [
        {
            "id": item.id,
            "uri": f"/media/{item.id}/signed",
            "type": item.media_type,
            "fileName": item.original_filename,
            "progress": 100,
            "status": "ready",
        }
        for item in report.evidence
    ]
    return {
        "id": report.id,
        "publicId": report.public_id,
        "category": report.category,
        "categoryLabel": report.category_label,
        "eventStatus": report.event_status,
        "eventDate": report.event_time.date().isoformat(),
        "eventTime": report.event_time.time().isoformat(timespec="minutes"),
        "description": report.description,
        "severity": report.severity,
        "coordinate": {"latitude": report.latitude, "longitude": report.longitude},
        "address": report.address,
        "evidence": evidence,
        "additionalInformation": report.additional_information,
        "isAnonymous": report.is_anonymous,
        "accuracyConfirmed": report.accuracy_confirmed,
        "updatedAt": report.updated_at,
        "status": report.status,
        "submittedAt": report.created_at,
        "statusHistory": history,
        "moderatorMessage": report.moderator_message,
    }


def alert_payload(alert: Alert) -> dict:
    return {
        "id": alert.id,
        "incidentId": alert.incident_id,
        "category": alert.category,
        "title": alert.title,
        "body": alert.body,
        "coordinate": {"latitude": alert.latitude, "longitude": alert.longitude},
        "distanceMeters": alert.distance_meters,
        "createdAt": alert.created_at,
        "expiresAt": alert.expires_at,
        "recommendedAction": alert.recommended_action,
        "risk": alert.risk,
        "read": alert.read_at is not None,
        "timeLabel": alert.created_at.isoformat(),
    }
