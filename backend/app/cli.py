from __future__ import annotations

import argparse

from sqlalchemy import select

from app.db.session import Base, SessionLocal, engine
from app.models import entities  # noqa: F401
from app.models.entities import Report, ReportStatusHistory, utcnow
from app.seed import seed_database


def main() -> None:
    parser = argparse.ArgumentParser(prog="weruh")
    parser.add_argument("command", choices=["init-db", "seed", "reset-db", "verify", "reject", "expire"])
    parser.add_argument("report_id", nargs="?")
    args = parser.parse_args()
    if args.command == "reset-db":
        Base.metadata.drop_all(engine)
    Base.metadata.create_all(engine)
    with SessionLocal() as db:
        if args.command in {"seed", "reset-db"}:
            seed_database(db)
        elif args.command in {"verify", "reject", "expire"}:
            if not args.report_id:
                parser.error("report_id diperlukan")
            report = db.scalar(select(Report).where((Report.id == args.report_id) | (Report.public_id == args.report_id)))
            if not report:
                parser.error("laporan tidak ditemukan")
            status = {"verify": "verified", "reject": "rejected", "expire": "expired"}[args.command]
            report.status = status
            db.add(ReportStatusHistory(report_id=report.id, status=status, actor_label="Development CLI", reason=f"Transisi deterministik: {status}", created_at=utcnow()))
            db.commit()
    print(f"WERUH command '{args.command}' selesai.")


if __name__ == "__main__":
    main()
