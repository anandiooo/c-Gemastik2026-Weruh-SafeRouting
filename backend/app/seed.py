from __future__ import annotations

from datetime import datetime, timedelta, timezone

from sqlalchemy import select
from sqlalchemy.orm import Session

from app.core.security import hash_password
from app.models.entities import (
    Alert,
    Incident,
    NotificationPreference,
    Profile,
    RiskCell,
    SourceEvent,
    User,
)


DEMO_EMAIL = "demo@weruh.id"
DEMO_PASSWORD = "WeruhDemo123!"
MODERATOR_EMAIL = "moderator@weruh.id"


def seed_database(db: Session) -> None:
    if db.scalar(select(User).where(User.email == DEMO_EMAIL)):
        return
    now = datetime.now(timezone.utc)
    demo = User(id="00000000-0000-4000-8000-000000000001", email=DEMO_EMAIL, password_hash=hash_password(DEMO_PASSWORD), role="user")
    demo.profile = Profile(full_name="Bagas Pradana", verified=True)
    moderator = User(id="00000000-0000-4000-8000-000000000002", email=MODERATOR_EMAIL, password_hash=hash_password(DEMO_PASSWORD), role="moderator")
    moderator.profile = Profile(full_name="Moderator WERUH", verified=True)
    db.add_all([demo, moderator])
    db.flush()
    categories = ["begal", "tawuran", "theft", "harassment", "suspicious_activity", "other"]
    db.add_all([
        NotificationPreference(user_id=demo.id, categories=categories, radius_meters=1500),
        NotificationPreference(user_id=moderator.id, categories=categories, radius_meters=1500),
    ])
    incidents = [
        Incident(
            id="10000000-0000-4000-8000-000000000001",
            category="begal", title="Laporan perampasan di koridor Pandanaran",
            description="Laporan warga telah ditinjau. Pengguna disarankan meningkatkan kewaspadaan dan mempertimbangkan rute alternatif.",
            source_type="citizen", latitude=-6.9881, longitude=110.4112, address="Jl. Pandanaran, Semarang Tengah",
            event_time=now - timedelta(minutes=35), received_time=now - timedelta(minutes=30), severity=4, confidence=0.88,
            validation_status="verified", is_anonymous=True, expires_at=now + timedelta(hours=3), confirmations=3,
        ),
        Incident(
            id="10000000-0000-4000-8000-000000000002",
            category="suspicious_activity", title="Aktivitas mencurigakan dilaporkan warga",
            description="Informasi masih menunggu verifikasi dan memiliki pengaruh terbatas pada estimasi risiko.",
            source_type="citizen", latitude=-6.9742, longitude=110.4217, address="Sekitar Simpang Lima, Semarang",
            event_time=now - timedelta(minutes=20), received_time=now - timedelta(minutes=15), severity=2, confidence=0.42,
            validation_status="pending", is_anonymous=True, expires_at=now + timedelta(hours=2), confirmations=0,
        ),
        Incident(
            id="10000000-0000-4000-8000-000000000003",
            category="theft", title="Riwayat pencurian kendaraan",
            description="Catatan historis terverifikasi untuk konteks area; bukan kejadian aktif.",
            source_type="official", latitude=-7.0030, longitude=110.4380, address="Tembalang, Semarang",
            event_time=now - timedelta(days=18), received_time=now - timedelta(days=17), severity=3, confidence=0.95,
            validation_status="verified", is_anonymous=True, expires_at=None, confirmations=5,
        ),
    ]
    db.add_all(incidents)
    db.add_all([
        RiskCell(id="20000000-0000-4000-8000-000000000001", latitude=-6.9881, longitude=110.4112, radius_meters=550, historical_risk=22, live_risk=68, cctv_risk=0, final_risk=58, level="high"),
        RiskCell(id="20000000-0000-4000-8000-000000000002", latitude=-7.0030, longitude=110.4380, radius_meters=700, historical_risk=44, live_risk=8, cctv_risk=0, final_risk=31, level="medium"),
    ])
    db.add(Alert(
        id="30000000-0000-4000-8000-000000000001", user_id=demo.id, incident_id=incidents[0].id, category="begal",
        title="Potensi risiko di rute sekitar Pandanaran",
        body="Ada laporan terverifikasi di dekat koridor perjalanan. Informasi dapat berubah; disarankan mempertimbangkan alternatif.",
        latitude=incidents[0].latitude, longitude=incidents[0].longitude, distance_meters=620,
        recommended_action="Bandingkan rute dengan estimasi risiko lebih rendah.", risk="high", expires_at=now + timedelta(hours=3), delivered_at=now,
    ))
    db.add_all([
        SourceEvent(source_type="news", external_id="sample-news-001", event_time=now - timedelta(days=90), published_time=now - timedelta(days=89), received_time=now, processing_status="historical_sample", payload={"label": "historical_theft", "institutional": False}),
        SourceEvent(source_type="cctv", external_id="sample-cctv-001", event_time=now - timedelta(minutes=10), received_time=now, processing_status="candidate", payload={"label": "crowd_gathering", "confidence": 0.51, "humanReviewRequired": True, "simulation": True}),
    ])
    db.commit()
