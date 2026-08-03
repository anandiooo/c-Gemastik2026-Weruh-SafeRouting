from __future__ import annotations

import os

os.environ["WERUH_ENVIRONMENT"] = "test"
os.environ["WERUH_DATABASE_URL"] = "sqlite://"
os.environ["WERUH_JWT_SECRET"] = "test-secret-that-is-not-used-outside-tests"
os.environ["WERUH_ROUTING_PROVIDER"] = "deterministic"
os.environ["WERUH_RATE_LIMIT_PER_MINUTE"] = "1000"
os.environ["WERUH_STORAGE_ROOT"] = ".data/test-evidence"

import pytest
from fastapi.testclient import TestClient

from app.db.session import Base, SessionLocal, engine
from app.main import app, requests_by_ip
from app.seed import seed_database


@pytest.fixture()
def client():
    Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    requests_by_ip.clear()
    with SessionLocal() as db:
        seed_database(db)
    with TestClient(app) as test_client:
        yield test_client


def auth_headers(client: TestClient, email: str = "demo@weruh.id", password: str = "WeruhDemo123!") -> dict[str, str]:
    response = client.post("/auth/login", json={"email": email, "password": password})
    assert response.status_code == 200, response.text
    return {"Authorization": f"Bearer {response.json()['session']['accessToken']}"}


@pytest.fixture()
def user_headers(client: TestClient) -> dict[str, str]:
    return auth_headers(client)


@pytest.fixture()
def moderator_headers(client: TestClient) -> dict[str, str]:
    return auth_headers(client, "moderator@weruh.id")
