from __future__ import annotations

from math import asin, cos, radians, sin, sqrt
from typing import Protocol
from hashlib import sha256

import httpx

from app.core.config import get_settings
from app.core.errors import app_error


class RoutingProvider(Protocol):
    def get_routes(self, origin: dict[str, float], destination: dict[str, float]) -> list[dict]: ...


def direct_distance(origin: dict[str, float], destination: dict[str, float]) -> float:
    radius = 6_371_000.0
    lat1, lat2 = radians(origin["latitude"]), radians(destination["latitude"])
    dlat, dlon = lat2 - lat1, radians(destination["longitude"] - origin["longitude"])
    value = sin(dlat / 2) ** 2 + cos(lat1) * cos(lat2) * sin(dlon / 2) ** 2
    return 2 * radius * asin(sqrt(value))


class DeterministicRoutingProvider:
    """Repeatable local road-like corridor geometry for credential-free demos and tests."""

    def get_routes(self, origin: dict[str, float], destination: dict[str, float]) -> list[dict]:
        distance = direct_distance(origin, destination)
        if distance < 50:
            raise app_error("ROUTE_NOT_FOUND", status_code=404, message="Titik awal dan tujuan terlalu dekat.")

        def make(label: str, lat_bend: float, lon_bend: float, factor: float) -> dict:
            points = [origin]
            for ratio, bend_ratio in ((0.18, 0.55), (0.38, 1.0), (0.62, 0.8), (0.82, 0.35)):
                points.append({"latitude": origin["latitude"] + (destination["latitude"] - origin["latitude"]) * ratio + lat_bend * bend_ratio, "longitude": origin["longitude"] + (destination["longitude"] - origin["longitude"]) * ratio + lon_bend * bend_ratio})
            points.append(destination)
            fingerprint = sha256(f"{origin}|{destination}|{label}".encode()).hexdigest()[:8]
            return {"id": f"local-{label}-{fingerprint}", "coordinates": points, "distanceMeters": distance * factor, "durationSeconds": distance * factor / 7.2 + 180}

        return [make("fast", 0.0015, -0.001, 1.18), make("balanced", -0.004, 0.003, 1.34), make("safe", 0.006, 0.004, 1.48)]


class OsrmRoutingProvider:
    def get_routes(self, origin: dict[str, float], destination: dict[str, float]) -> list[dict]:
        settings = get_settings()
        coordinates = f"{origin['longitude']},{origin['latitude']};{destination['longitude']},{destination['latitude']}"
        url = f"{settings.osrm_base_url.rstrip('/')}/route/v1/driving/{coordinates}"
        try:
            response = httpx.get(url, params={"alternatives": 3, "overview": "full", "geometries": "geojson", "steps": "false"}, timeout=settings.routing_timeout_seconds)
            response.raise_for_status()
            body = response.json()
        except httpx.TimeoutException as exc:
            raise app_error("TIMEOUT", status_code=504) from exc
        except (httpx.HTTPError, ValueError) as exc:
            raise app_error("PROVIDER_UNAVAILABLE", status_code=503) from exc
        routes = body.get("routes") if body.get("code") == "Ok" else None
        if not routes:
            raise app_error("ROUTE_NOT_FOUND", status_code=404)
        normalized = []
        for index, route in enumerate(routes[:3]):
            geometry = route.get("geometry", {}).get("coordinates", [])
            if len(geometry) < 2:
                continue
            fingerprint = sha256(str(geometry).encode()).hexdigest()[:8]
            normalized.append({"id": f"osrm-{index}-{fingerprint}", "coordinates": [{"latitude": lat, "longitude": lon} for lon, lat in geometry], "distanceMeters": float(route["distance"]), "durationSeconds": float(route["duration"])})
        if not normalized:
            raise app_error("PROVIDER_UNAVAILABLE", status_code=503, message="Penyedia rute mengirim geometri yang tidak valid.")
        return normalized


def get_routing_provider() -> RoutingProvider:
    return OsrmRoutingProvider() if get_settings().routing_provider == "osrm" else DeterministicRoutingProvider()
