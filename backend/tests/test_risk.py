from app.services.risk import freshness_decay, rank_routes, spatial_decay


def test_decay_functions_are_monotonic():
    assert freshness_decay(0, 60) == 1
    assert freshness_decay(120, 60) < freshness_decay(60, 60)
    assert spatial_decay(800) < spatial_decay(100)


def test_empty_risk_layers_still_rank_deterministically():
    raw = [
        {"id": "short", "coordinates": [{"latitude": -6.97, "longitude": 110.41}, {"latitude": -6.98, "longitude": 110.42}], "distanceMeters": 1500, "durationSeconds": 300},
        {"id": "long", "coordinates": [{"latitude": -6.97, "longitude": 110.41}, {"latitude": -6.99, "longitude": 110.43}], "distanceMeters": 2400, "durationSeconds": 480},
    ]
    ranked = rank_routes(raw, [], [], "balanced")
    assert [item["preference"] for item in ranked] == ["fastest", "safest"]
    assert next(item for item in ranked if item["recommended"])["id"] == "short"
