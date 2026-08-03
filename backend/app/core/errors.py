from dataclasses import dataclass, field
from typing import Any


@dataclass
class AppException(Exception):
    code: str
    message: str
    status_code: int = 400
    field_errors: dict[str, str] = field(default_factory=dict)
    details: dict[str, Any] = field(default_factory=dict)

    def __str__(self) -> str:
        return self.message


ERROR_MESSAGES = {
    "NETWORK_ERROR": "Jaringan tidak dapat dijangkau.",
    "TIMEOUT": "Permintaan melewati batas waktu.",
    "ROUTE_NOT_FOUND": "Rute jalan tidak ditemukan untuk titik tersebut.",
    "VALIDATION_ERROR": "Data yang dikirim belum valid.",
    "UPLOAD_FAILED": "Bukti tidak dapat disimpan.",
    "NOT_FOUND": "Data tidak ditemukan.",
    "UNAUTHORIZED": "Sesi tidak valid atau telah berakhir.",
    "FORBIDDEN": "Anda tidak memiliki izin untuk tindakan ini.",
    "PROVIDER_UNAVAILABLE": "Penyedia layanan sedang tidak tersedia.",
    "RATE_LIMITED": "Terlalu banyak permintaan. Silakan coba lagi nanti.",
    "CONFLICT": "Data bertentangan dengan kondisi terbaru.",
    "UNKNOWN": "Terjadi kesalahan yang tidak terduga.",
}


def app_error(code: str, *, status_code: int = 400, message: str | None = None, **kwargs: Any) -> AppException:
    return AppException(code, message or ERROR_MESSAGES.get(code, ERROR_MESSAGES["UNKNOWN"]), status_code, **kwargs)

