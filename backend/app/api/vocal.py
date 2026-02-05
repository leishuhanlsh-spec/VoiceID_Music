"""
人声分离接口。

将上传的音频分离为人声与伴奏，返回人声片段标识或 URL。
"""

import logging
from typing import Any, Dict

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.core.processor import Processor

router = APIRouter()
logger = logging.getLogger(__name__)


class SeparateVocalRequest(BaseModel):
    """人声分离请求体。"""
    file_id: str = Field(..., description="上传接口返回的文件标识")


@router.post("/vocal/separate", response_model=Dict[str, Any])
async def separate_vocal(body: SeparateVocalRequest) -> Dict[str, Any]:
    """
    对已上传的音频进行人声/伴奏分离。
    file_id 来自上传接口返回。
    返回人声文件标识，供特征提取或对比使用。
    """
    # 占位：不调用实际处理逻辑
    _ = Processor()
    file_id = body.file_id
    if not file_id or file_id == "placeholder":
        raise HTTPException(
            status_code=400,
            detail="file_id 无效或上传逻辑未实现，当前仅支持占位调用",
        )
    return {
        "success": True,
        "file_id": file_id,
        "vocal_id": "placeholder_vocal",
        "message": "人声分离接口框架已就绪，具体分离逻辑待实现",
    }
