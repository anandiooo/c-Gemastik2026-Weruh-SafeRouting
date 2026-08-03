from __future__ import annotations

from datetime import date, datetime, time
from typing import Any, Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator, model_validator


def to_camel(value: str) -> str:
    head, *tail = value.split("_")
    return head + "".join(word.capitalize() for word in tail)


class ApiModel(BaseModel):
    model_config = ConfigDict(alias_generator=to_camel, populate_by_name=True, from_attributes=True)


class Coordinate(ApiModel):
    latitude: float = Field(ge=-90, le=90)
    longitude: float = Field(ge=-180, le=180)


class LoginRequest(ApiModel):
    email: str = Field(min_length=3, max_length=320)
    password: str = Field(min_length=8, max_length=256)

    @field_validator("email")
    @classmethod
    def normalize_email(cls, value: str) -> str:
        return value.strip().lower()


class RegisterRequest(LoginRequest):
    full_name: str = Field(min_length=3, max_length=160)
    terms_accepted: bool = True

    @model_validator(mode="after")
    def terms_required(self):
        if not self.terms_accepted:
            raise ValueError("Syarat dan kebijakan privasi harus disetujui.")
        return self


class ForgotPasswordRequest(ApiModel):
    email: str = Field(min_length=3, max_length=320)


class RefreshRequest(ApiModel):
    refresh_token: str


class LogoutRequest(ApiModel):
    refresh_token: str | None = None


class SessionResponse(ApiModel):
    access_token: str
    refresh_token: str
    expires_at: datetime


class ProfileResponse(ApiModel):
    id: str
    full_name: str
    email: str
    avatar_uri: str | None = None
    verified: bool
    report_count: int = 0
    verified_report_count: int = 0
    alert_count: int = 0


class AuthResponse(ApiModel):
    session: SessionResponse
    profile: ProfileResponse


class ProfileUpdate(ApiModel):
    full_name: str | None = Field(default=None, min_length=3, max_length=160)
    avatar_uri: str | None = Field(default=None, max_length=1024)


class IncidentResponse(ApiModel):
    id: str
    category: str
    category_label: str
    title: str
    description: str
    source_type: str
    coordinate: Coordinate
    address: str
    event_time: datetime
    published_time: datetime | None = None
    received_time: datetime
    severity: int
    confidence: float
    validation_status: str
    evidence_urls: list[str]
    reporter_name: str | None = None
    is_anonymous: bool
    expires_at: datetime | None = None
    confirmations: int
    risk: Literal["low", "medium", "high", "critical"]
    location: str
    time_label: str
    status: str
    latitude: float
    longitude: float
    distance_meters: float | None = None


class RiskCellResponse(ApiModel):
    id: str
    center: Coordinate
    radius_meters: int
    historical_risk: float
    live_risk: float
    cctv_risk: float
    final_risk: float
    level: str
    updated_at: datetime


class EvidenceInput(ApiModel):
    id: str | None = None
    uri: str
    type: Literal["image", "video"]
    file_name: str | None = None
    progress: int = 100
    status: str = "ready"


class ReportCreate(ApiModel):
    category: str
    category_label: str
    event_status: Literal["active", "completed"]
    event_date: date
    event_time: time
    description: str = Field(min_length=20, max_length=2000)
    severity: int = Field(ge=1, le=5)
    coordinate: Coordinate
    address: str = Field(min_length=3, max_length=500)
    evidence: list[EvidenceInput] = Field(default_factory=list, max_length=5)
    additional_information: str = Field(default="", max_length=1000)
    is_anonymous: bool = False
    accuracy_confirmed: bool

    @model_validator(mode="after")
    def accuracy_required(self):
        if not self.accuracy_confirmed:
            raise ValueError("Konfirmasi keakuratan laporan diperlukan.")
        return self


class ReportUpdate(ApiModel):
    description: str | None = Field(default=None, min_length=20, max_length=2000)
    additional_information: str | None = Field(default=None, max_length=1000)
    severity: int | None = Field(default=None, ge=1, le=5)
    address: str | None = Field(default=None, min_length=3, max_length=500)
    coordinate: Coordinate | None = None


class ReportHistoryResponse(ApiModel):
    status: str
    label: str
    timestamp: datetime
    note: str | None = None
    actor: str | None = None


class ReportEvidenceResponse(ApiModel):
    id: str
    uri: str
    type: str
    file_name: str | None = None
    progress: int = 100
    status: str = "ready"


class ReportResponse(ApiModel):
    id: str
    public_id: str
    category: str
    category_label: str
    event_status: str
    event_date: str
    event_time: str
    description: str
    severity: int
    coordinate: Coordinate
    address: str
    evidence: list[ReportEvidenceResponse]
    additional_information: str
    is_anonymous: bool
    accuracy_confirmed: bool
    updated_at: datetime
    status: str
    submitted_at: datetime
    status_history: list[ReportHistoryResponse]
    moderator_message: str | None = None


class ModerationRequest(ApiModel):
    status: Literal["verified", "rejected", "expired"]
    reason: str = Field(min_length=3, max_length=1000)
    confidence: float | None = Field(default=None, ge=0, le=1)


class RouteRequest(ApiModel):
    origin: Coordinate
    destination: Coordinate
    preference: Literal["fastest", "balanced", "safest"] = "balanced"
    travel_mode: Literal["driving"] = "driving"
    avoid_incident_ids: list[str] = Field(default_factory=list)


class RouteCandidateResponse(ApiModel):
    id: str
    name: str
    preference: str
    coordinates: list[Coordinate]
    distance_meters: float
    duration_seconds: float
    risk_score: float
    maximum_segment_risk: float
    travel_time_overhead_percent: float
    avoided_incident_ids: list[str]
    avoided_high_risk_zone_ids: list[str]
    explanation: list[str]
    generalized_cost: float
    label: str
    duration: int
    distance: float
    risk: str
    risk_reduction: float
    incident_count: int
    recommended: bool


class RouteResponse(ApiModel):
    routes: list[RouteCandidateResponse]
    recommended_route_id: str
    generated_at: datetime
    expires_at: datetime
    method_version: str
    disclaimer: str


class AlertResponse(ApiModel):
    id: str
    incident_id: str
    category: str
    title: str
    body: str
    coordinate: Coordinate
    distance_meters: int
    created_at: datetime
    expires_at: datetime
    recommended_action: str
    risk: str
    read: bool
    time_label: str


class NotificationPreferenceResponse(ApiModel):
    master_enabled: bool
    critical_events: bool
    nearby_incidents: bool
    report_status: bool
    route_risk_changes: bool
    categories: list[str]
    radius_meters: int
    quiet_hours_enabled: bool
    quiet_hours_start: str
    quiet_hours_end: str
    device_permission: Literal["unknown", "granted", "denied"] = "unknown"


class NotificationPreferenceUpdate(ApiModel):
    master_enabled: bool | None = None
    critical_events: bool | None = None
    nearby_incidents: bool | None = None
    report_status: bool | None = None
    route_risk_changes: bool | None = None
    categories: list[str] | None = None
    radius_meters: int | None = Field(default=None, ge=100, le=10_000)
    quiet_hours_enabled: bool | None = None
    quiet_hours_start: str | None = Field(default=None, pattern=r"^\d{2}:\d{2}$")
    quiet_hours_end: str | None = Field(default=None, pattern=r"^\d{2}:\d{2}$")


class SignedMediaResponse(ApiModel):
    url: str
    expires_at: datetime


class HealthResponse(ApiModel):
    status: str
    version: str
    details: dict[str, Any] = Field(default_factory=dict)

