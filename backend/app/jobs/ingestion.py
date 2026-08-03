from __future__ import annotations

from typing import Protocol


class PublicNewsProvider(Protocol):
    def fetch_candidates(self) -> list[dict]: ...


class CctvEventProvider(Protocol):
    def fetch_candidate_events(self) -> list[dict]: ...


class DeterministicSampleIngestion:
    """Explicit sample boundary; it does not fetch real news or institutional CCTV."""

    def fetch_candidates(self) -> list[dict]:
        return [{"externalId": "sample-news-001", "kind": "historical", "simulation": True}]

    def fetch_candidate_events(self) -> list[dict]:
        return [{"externalId": "sample-cctv-001", "label": "crowd_gathering", "humanReviewRequired": True, "simulation": True}]
