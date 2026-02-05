"""
声纹特征提取接口。

返回音频的声纹特征向量，用于后续相似度计算。
"""

import logging
from typing import Any, Dict, List

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.core.extractor import Extractor

router = APIRouter()
logger = logging.getLogger(__name__)


class ExtractFeaturesRequest(BaseModel):
    """特征提取请求体。"""
    file_id: str = Field(..., description="上传或人声分离返回的文件标识")
    quality_mode: str = Field(default="accurate", description="fast | accurate")


@router.post("/features/extract", response_model=Dict[str, Any])
async def extract_features(body: ExtractFeaturesRequest) -> Dict[str, Any]:
    """
    提取音频的声纹特征向量。
    file_id 为上传或人声分离后返回的标识。
    quality_mode: fast | accurate。
    返回特征向量（浮点数组），供对比接口使用。
    """
    _ = Extractor()
    if body.quality_mode not in ("fast", "accurate"):
        raise HTTPException(status_code=400, detail="quality_mode 仅支持 fast 或 accurate")
    # 占位：返回空向量
    placeholder_vector: List[float] = []
    return {
        "success": True,
        "file_id": body.file_id,
        "quality_mode": body.quality_mode,
        "embedding": placeholder_vector,
        "message": "特征提取接口框架已就绪，具体提取逻辑待实现",
    }
