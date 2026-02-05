"""
声纹对比接口。

计算两段音频声纹的相似度（0-1），返回匹配结论与置信度。
"""

import logging
from typing import Any, Dict, Literal

from fastapi import APIRouter, HTTPException, UploadFile, File
from pydantic import BaseModel, Field

from app.config import get_settings
from app.utils.validation import validate_audio_upload

router = APIRouter()
logger = logging.getLogger(__name__)


class CompareResponse(BaseModel):
    """声纹对比响应模型。"""

    similarity: float = Field(..., ge=0, le=1, description="相似度 0-1")
    match: bool = Field(..., description="是否判定为同一人")
    confidence: Literal["high", "medium", "low"] = Field(
        ..., description="置信度档位"
    )
    message: str = ""


@router.post("/compare", response_model=CompareResponse)
async def compare_voiceprints(
    audio_a: UploadFile = File(..., description="音频 A"),
    audio_b: UploadFile = File(..., description="音频 B"),
    mode: Literal["fast", "accurate"] = "accurate",
) -> CompareResponse:
    """
    双音频声纹对比（1:1）。
    支持直接上传两段音频，或后续扩展为 file_id 方式。
    返回相似度、是否匹配、置信度（high/medium/low）。
    """
    settings = get_settings()
    for f in (audio_a, audio_b):
        try:
            validate_audio_upload(f, max_size=settings.max_upload_bytes)
        except ValueError as e:
            raise HTTPException(status_code=400, detail=str(e)) from e
    # 占位：不执行特征提取与相似度计算
    return CompareResponse(
        similarity=0.0,
        match=False,
        confidence="low",
        message="声纹对比接口框架已就绪，具体特征提取与相似度计算待实现",
    )
