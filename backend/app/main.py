from __future__ import annotations

import logging
import time
from collections import defaultdict, deque
from collections.abc import AsyncIterator
from contextlib import asynccontextmanager
from uuid import uuid4

from fastapi import FastAPI, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse

from app.api.router import router
from app.core.config import get_settings
from app.core.errors import AppException, ERROR_MESSAGES
from app.db.session import Base, SessionLocal, engine
from app.models import entities  # noqa: F401
from app.seed import seed_database


logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(name)s %(message)s")
logger = logging.getLogger("weruh.api")
requests_by_ip: dict[str, deque[float]] = defaultdict(deque)


@asynccontextmanager
async def lifespan(_: FastAPI) -> AsyncIterator[None]:
    settings = get_settings()
    if settings.auto_create_schema or settings.database_url.startswith("sqlite"):
        Base.metadata.create_all(engine)
    settings.storage_root.mkdir(parents=True, exist_ok=True)
    if settings.seed_on_start:
        with SessionLocal() as db:
            seed_database(db)
    yield


app = FastAPI(
    title="WERUH API",
    version="1.0.0",
    description="API risiko perjalanan perkotaan WERUH. Skor adalah estimasi relatif dan bukan jaminan keselamatan.",
    lifespan=lifespan,
)
settings = get_settings()
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origins,
    allow_credentials=False,
    allow_methods=["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
    allow_headers=["Authorization", "Content-Type", "Idempotency-Key", "X-Request-ID"],
    expose_headers=["X-Request-ID", "X-Total-Count", "X-Offset"],
)


@app.middleware("http")
async def request_context(request: Request, call_next):
    request_id = request.headers.get("X-Request-ID", str(uuid4()))[:100]
    started = time.monotonic()
    ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    bucket = requests_by_ip[ip]
    while bucket and bucket[0] < now - 60:
        bucket.popleft()
    if len(bucket) >= settings.rate_limit_per_minute:
        return JSONResponse(
            status_code=429,
            content={"error": {"code": "RATE_LIMITED", "message": ERROR_MESSAGES["RATE_LIMITED"], "fieldErrors": {}, "details": {}, "requestId": request_id}},
            headers={"X-Request-ID": request_id},
        )
    bucket.append(now)
    response = await call_next(request)
    response.headers["X-Request-ID"] = request_id
    logger.info("request method=%s path=%s status=%s duration_ms=%d request_id=%s", request.method, request.url.path, response.status_code, (time.monotonic() - started) * 1000, request_id)
    return response


@app.exception_handler(AppException)
async def app_exception_handler(request: Request, exc: AppException) -> JSONResponse:
    request_id = request.headers.get("X-Request-ID", "unknown")
    return JSONResponse(
        status_code=exc.status_code,
        content={"error": {"code": exc.code, "message": exc.message, "fieldErrors": exc.field_errors, "details": exc.details, "requestId": request_id}},
    )


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(request: Request, exc: RequestValidationError) -> JSONResponse:
    fields = {".".join(str(part) for part in error["loc"] if part not in {"body", "query"}): error["msg"] for error in exc.errors()}
    return JSONResponse(
        status_code=422,
        content={"error": {"code": "VALIDATION_ERROR", "message": ERROR_MESSAGES["VALIDATION_ERROR"], "fieldErrors": fields, "details": {}, "requestId": request.headers.get("X-Request-ID", "unknown")}},
    )


@app.exception_handler(Exception)
async def unhandled_exception_handler(request: Request, exc: Exception) -> JSONResponse:
    request_id = request.headers.get("X-Request-ID", "unknown")
    logger.exception("unhandled request_id=%s", request_id)
    return JSONResponse(
        status_code=500,
        content={"error": {"code": "UNKNOWN", "message": ERROR_MESSAGES["UNKNOWN"], "fieldErrors": {}, "details": {}, "requestId": request_id}},
    )


app.include_router(router)
