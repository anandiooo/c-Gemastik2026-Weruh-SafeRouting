from __future__ import annotations

from fastapi.testclient import TestClient

from test_api import REPORT


def test_submit_verify_map_route_alert_flow(client: TestClient, user_headers: dict[str, str], moderator_headers: dict[str, str]):
    created = client.post("/reports", json=REPORT, headers={**user_headers, "Idempotency-Key": "e2e-report"})
    assert created.status_code == 201
    report_id = created.json()["id"]

    moderated = client.post(
        f"/moderation/reports/{report_id}/status",
        headers=moderator_headers,
        json={"status": "verified", "reason": "Lokasi, waktu, dan uraian telah dikonfirmasi untuk demo terkontrol.", "confidence": 0.9},
    )
    assert moderated.status_code == 200, moderated.text
    assert moderated.json()["status"] == "verified"

    incidents = client.get("/incidents").json()
    verified = next(item for item in incidents if item["description"] == REPORT["description"])
    assert verified["validationStatus"] == "verified"

    route_response = client.post(
        "/routes/recommend",
        headers=user_headers,
        json={
            "origin": {"latitude": -6.9667, "longitude": 110.4167},
            "destination": {"latitude": -7.0051, "longitude": 110.4381},
            "preference": "safest",
        },
    )
    assert route_response.status_code == 200, route_response.text
    routes = route_response.json()["routes"]
    assert len(routes) == 3
    assert sum(1 for route in routes if route["recommended"]) == 1
    assert all(route["explanation"] for route in routes)

    alerts = client.get("/alerts", headers=user_headers)
    assert alerts.status_code == 200
    assert any(alert["incidentId"] == verified["id"] for alert in alerts.json())


def test_non_moderator_cannot_verify_report(client: TestClient, user_headers: dict[str, str]):
    report = client.post("/reports", json=REPORT, headers={**user_headers, "Idempotency-Key": "forbidden-moderation"}).json()
    response = client.post(f"/moderation/reports/{report['id']}/status", headers=user_headers, json={"status": "verified", "reason": "Tidak berwenang."})
    assert response.status_code == 403
