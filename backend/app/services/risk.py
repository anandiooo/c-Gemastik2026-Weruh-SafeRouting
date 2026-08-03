from __future__ import annotations

from datetime import datetime, timezone
from math import asin, cos, exp, radians, sin, sqrt
from typing import Any

from app.models.entities import Incident, RiskCell


RISK_METHOD_VERSION = "weruh-risk-v1"
HALF_LIVES_MINUTES = {"begal": 60, "tawuran": 60, "suspicious_activity": 180, "theft": 720, "harassment": 360, "other": 360}
VALIDATION_WEIGHTS = {"verified": 1.0, "review": 0.65, "pending": 0.25, "rejected": 0.0, "expired": 0.0}
SOURCE_WEIGHTS = {"official": 1.0, "citizen": 0.85, "news": 0.0, "cctv": 0.45, "simulation": 0.7}
PREFERENCE_LAMBDA = {"fastest": 0.2, "balanced": 0.5, "safest": 0.75}
SPATIAL_SIGMA_METERS = 450.0
ROUTE_SAMPLE_STEP = 120.0


def haversine(a: dict[str, float], b: dict[str, float]) -> float:
    radius = 6_371_000.0
    lat1, lat2 = radians(a["latitude"]), radians(b["latitude"])
    dlat = lat2 - lat1
    dlon = radians(b["longitude"] - a["longitude"])
    h = sin(dlat / 2) ** 2 + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    return 2 * radius * asin(sqrt(h))


def freshness_decay(age_minutes: float, half_life_minutes: float) -> float:
    return 2 ** (-max(0.0, age_minutes) / half_life_minutes)


def spatial_decay(distance_meters: float, sigma_meters: float = SPATIAL_SIGMA_METERS) -> float:
    return exp(-(distance_meters**2) / (2 * sigma_meters**2))


def risk_level(score: float) -> str:
    if score >= 75:
        return "critical"
    if score >= 50:
        return "high"
    if score >= 25:
        return "medium"
    return "low"


def incident_risk_at(incident: Incident, coordinate: dict[str, float], now: datetime) -> float:
    expires_at = incident.expires_at if not incident.expires_at or incident.expires_at.tzinfo else incident.expires_at.replace(tzinfo=timezone.utc)
    event_time = incident.event_time if incident.event_time.tzinfo else incident.event_time.replace(tzinfo=timezone.utc)
    if expires_at and expires_at < now:
        return 0.0
    validation = VALIDATION_WEIGHTS.get(incident.validation_status, 0)
    source = SOURCE_WEIGHTS.get(incident.source_type, 0.4)
    if not validation or not source:
        return 0.0
    age = max(0.0, (now - event_time).total_seconds() / 60)
    half_life = HALF_LIVES_MINUTES.get(incident.category, 360)
    distance = haversine({"latitude": incident.latitude, "longitude": incident.longitude}, coordinate)
    return incident.severity * 20 * incident.confidence * validation * source * freshness_decay(age, half_life) * spatial_decay(distance)


def interpolate(a: dict[str, float], b: dict[str, float], ratio: float) -> dict[str, float]:
    return {"latitude": a["latitude"] + (b["latitude"] - a["latitude"]) * ratio, "longitude": a["longitude"] + (b["longitude"] - a["longitude"]) * ratio}


def sample_route(coordinates: list[dict[str, float]]) -> list[dict[str, float]]:
    if len(coordinates) < 2:
        return coordinates
    samples = [coordinates[0]]
    for start, end in zip(coordinates, coordinates[1:]):
        distance = haversine(start, end)
        count = max(1, int(distance / ROUTE_SAMPLE_STEP))
        samples.extend(interpolate(start, end, index / count) for index in range(1, count + 1))
    return samples


def distance_to_route(point: dict[str, float], route: list[dict[str, float]]) -> float:
    return min((haversine(point, sample) for sample in sample_route(route)), default=float("inf"))


def score_route(route: dict[str, Any], incidents: list[Incident], cells: list[RiskCell], now: datetime | None = None) -> dict[str, Any]:
    current = now or datetime.now(timezone.utc)
    samples = sample_route(route["coordinates"])
    risks: list[float] = []
    for sample in samples:
        live = sum(incident_risk_at(incident, sample, current) for incident in incidents)
        historical = sum(cell.final_risk * spatial_decay(haversine({"latitude": cell.latitude, "longitude": cell.longitude}, sample), max(cell.radius_meters, 100)) * 0.45 for cell in cells)
        risks.append(min(100.0, live + historical))
    mean = sum(risks) / max(1, len(risks))
    maximum = max(risks, default=0.0)
    nearby_incidents = [incident.id for incident in incidents if distance_to_route({"latitude": incident.latitude, "longitude": incident.longitude}, route["coordinates"]) <= 500]
    nearby_high_cells = [cell.id for cell in cells if cell.level in {"high", "critical"} and distance_to_route({"latitude": cell.latitude, "longitude": cell.longitude}, route["coordinates"]) <= cell.radius_meters]
    return {**route, "riskScore": 0.7 * mean + 0.3 * maximum, "maximumSegmentRisk": maximum, "nearbyIncidentIds": nearby_incidents, "nearbyHighRiskZoneIds": nearby_high_cells}


def rank_routes(routes: list[dict[str, Any]], incidents: list[Incident], cells: list[RiskCell], requested_preference: str) -> list[dict[str, Any]]:
    scored = [score_route(route, incidents, cells) for route in routes]
    min_duration, max_duration = min(item["durationSeconds"] for item in scored), max(item["durationSeconds"] for item in scored)
    min_risk, max_risk = min(item["riskScore"] for item in scored), max(item["riskScore"] for item in scored)
    fastest = min(scored, key=lambda item: item["durationSeconds"])
    safest = min((item for item in scored if item["id"] != fastest["id"]), key=lambda item: item["riskScore"], default=fastest)
    fastest_nearby = fastest["nearbyIncidentIds"]
    preference_lambda = PREFERENCE_LAMBDA[requested_preference]
    prepared: list[dict[str, Any]] = []
    for item in scored:
        route_preference = "fastest" if item["id"] == fastest["id"] else "safest" if item["id"] == safest["id"] else "balanced"
        normalized_time = (item["durationSeconds"] - min_duration) / max(1, max_duration - min_duration)
        normalized_risk = (item["riskScore"] - min_risk) / max(1, max_risk - min_risk)
        overhead = round((item["durationSeconds"] - min_duration) / max(1, min_duration) * 100)
        reduction = round((max_risk - item["riskScore"]) / max(1, max_risk) * 100)
        avoided = [incident_id for incident_id in fastest_nearby if incident_id not in item["nearbyIncidentIds"]]
        labels = {"fastest": ("Rute Tercepat", "Tercepat"), "balanced": ("Rute Seimbang", "Seimbang"), "safest": ("Rute Risiko Terendah", "Risiko Terendah")}
        name, label = labels[route_preference]
        prepared.append({**item, "name": name, "preference": route_preference, "travelTimeOverheadPercent": overhead, "avoidedIncidentIds": avoided, "avoidedHighRiskZoneIds": item["nearbyHighRiskZoneIds"], "generalizedCost": (1 - preference_lambda) * normalized_time + preference_lambda * normalized_risk, "label": label, "duration": max(1, round(item["durationSeconds"] / 60)), "distance": item["distanceMeters"] / 1000, "risk": risk_level(item["riskScore"]), "riskReduction": reduction, "incidentCount": len(item["nearbyIncidentIds"]), "explanation": [f"{round((item['durationSeconds'] - min_duration) / 60)} menit lebih lama dari rute tercepat." if overhead else "Waktu tempuh tercepat dari pilihan tersedia.", f"{reduction}% estimasi risiko lebih rendah dibanding rute dengan paparan tertinggi.", f"{len(avoided)} laporan aktif dan {len(item['nearbyHighRiskZoneIds'])} area berisiko tinggi dihindari.", "Skor merupakan estimasi prototipe; kondisi lapangan dan kelengkapan data dapat berubah."]})
    recommended = min(prepared, key=lambda item: item["generalizedCost"])["id"]
    order = {"fastest": 0, "balanced": 1, "safest": 2}
    return [{**item, "recommended": item["id"] == recommended} for item in sorted(prepared, key=lambda item: order[item["preference"]])]
