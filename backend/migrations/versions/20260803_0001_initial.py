"""Initial WERUH schema with PostGIS generated point columns."""

from alembic import op

from app.db.session import Base
from app.models import entities  # noqa: F401


revision = "20260803_0001"
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    bind = op.get_bind()
    if bind.dialect.name == "postgresql":
        op.execute("CREATE EXTENSION IF NOT EXISTS postgis")
    Base.metadata.create_all(bind=bind)
    if bind.dialect.name == "postgresql":
        for table in ("incidents", "reports", "risk_cells", "saved_destinations", "recent_destinations"):
            op.execute(f"ALTER TABLE {table} ADD COLUMN location geometry(Point,4326) GENERATED ALWAYS AS (ST_SetSRID(ST_MakePoint(longitude, latitude),4326)) STORED")
            op.execute(f"CREATE INDEX ix_{table}_location_gist ON {table} USING GIST (location)")


def downgrade() -> None:
    bind = op.get_bind()
    Base.metadata.drop_all(bind=bind)
