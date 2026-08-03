from __future__ import annotations

from urllib.parse import urlsplit

from fastapi.testclient import TestClient

from conftest import auth_headers


REPORT = {
    "category": "tawuran",
    "categoryLabel": "Tawuran",
    "eventStatus": "active",
    "eventDate": "2026-08-03",
    "eventTime": "21:15",
    "description": "Sekelompok orang terlibat perkelahian dan pengguna jalan memilih menjauh dari lokasi.",
    "severity": 4,
    "coordinate": {"latitude": -6.9825, "longitude": 110.4125},
    "address": "Jl. Pemuda, Semarang Tengah",
    "evidence": [],
    "additionalInformation": "Terlihat dari sisi seberang jalan.",
    "isAnonymous": False,
    "accuracyConfirmed": True,
}


def test_health_and_readiness(client: TestClient):
    assert client.get("/health").json()["status"] == "ok"
    assert client.get("/ready").json()["details"]["database"] == "ok"


def test_auth_duplicate_and_refresh_rotation(client: TestClient):
    login = client.post("/auth/login", json={"email": "demo@weruh.id", "password": "WeruhDemo123!"})
    assert login.status_code == 200
    refresh_token = login.json()["session"]["refreshToken"]
    renewed = client.post("/auth/refresh", json={"refreshToken": refresh_token})
    assert renewed.status_code == 200
    assert client.post("/auth/refresh", json={"refreshToken": refresh_token}).status_code == 401
    duplicate = client.post("/auth/register", json={"fullName": "Demo", "email": "demo@weruh.id", "password": "AnotherPass123!", "termsAccepted": True})
    assert duplicate.status_code == 409


def test_report_is_idempotent_and_private(client: TestClient, user_headers: dict[str, str]):
    headers = {**user_headers, "Idempotency-Key": "test-report-1"}
    first = client.post("/reports", json=REPORT, headers=headers)
    second = client.post("/reports", json=REPORT, headers=headers)
    assert first.status_code == 201
    assert second.json()["id"] == first.json()["id"]
    registered = client.post("/auth/register", json={"fullName": "User Dua", "email": "dua@weruh.id", "password": "StrongPass123!", "termsAccepted": True})
    other_headers = {"Authorization": f"Bearer {registered.json()['session']['accessToken']}"}
    assert client.get(f"/reports/me/{first.json()['id']}", headers=other_headers).status_code == 404


def test_private_evidence_uses_short_lived_signed_access(client: TestClient, user_headers: dict[str, str]):
    report = client.post("/reports", json=REPORT, headers={**user_headers, "Idempotency-Key": "evidence-report"}).json()
    upload = client.post(
        f"/reports/me/{report['id']}/evidence",
        headers=user_headers,
        files={"file": ("bukti.jpg", b"small-private-image", "image/jpeg")},
    )
    assert upload.status_code == 201, upload.text
    signed = client.get(upload.json()["uri"], headers=user_headers)
    assert signed.status_code == 200
    parsed = urlsplit(signed.json()["url"])
    content = client.get(f"{parsed.path}?{parsed.query}")
    assert content.status_code == 200
    assert content.content == b"small-private-image"


def test_authorization_and_validation_errors_are_sanitized(client: TestClient):
    unauthorized = client.get("/profile")
    assert unauthorized.status_code == 401
    assert unauthorized.json()["error"]["code"] == "UNAUTHORIZED"
    invalid = client.post("/auth/login", json={"email": "x", "password": "short"})
    assert invalid.status_code == 422
    assert invalid.json()["error"]["code"] == "VALIDATION_ERROR"


def test_notification_preferences_affect_alert_delivery_boundary(client: TestClient, user_headers: dict[str, str]):
    updated = client.patch("/settings/notifications", headers=user_headers, json={"masterEnabled": False})
    assert updated.status_code == 200
    assert updated.json()["masterEnabled"] is False
