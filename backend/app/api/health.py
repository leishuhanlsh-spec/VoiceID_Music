"""
健康检查与服务状态接口。
"""

from datetime import datetime, timezone
from typing import Any, Dict

from fastapi import APIRouter

from app import __version__

router = APIRouter()


@router.get("/health", response_model=Dict[str, Any])
def health_check() -> Dict[str, Any]:
    """
    健康检查，用于监控与负载均衡探测。
    返回服务状态与版本信息。
    """
    return {
        "status": "ok",
        "version": __version__,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
