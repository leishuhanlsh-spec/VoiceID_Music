"""
音频上传接口。

支持 MP3、WAV、M4A，上传后返回文件标识供后续人声分离、特征提取、对比使用。
"""

import logging
from typing import Any, Dict

from fastapi import APIRouter, File, HTTPException, UploadFile

from app.config import get_settings
from app.utils.validation import validate_audio_upload

router = APIRouter()
logger = logging.getLogger(__name__)


@router.post("/upload", response_model=Dict[str, Any])
async def upload_audio(file: UploadFile = File(...)) -> Dict[str, Any]:
    """
    上传单段音频文件。
    支持格式：MP3、WAV、M4A。大小限制见配置（默认 100MB）。
    返回临时文件 ID，用于后续人声分离、特征提取、对比接口。
    """
    settings = get_settings()
    # 占位：仅做基础校验，不落盘、不实现存储
    try:
        validate_audio_upload(file, max_size=settings.max_upload_bytes)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e)) from e
    # 占位响应
    return {
        "success": True,
        "file_id": "placeholder",
        "filename": file.filename or "audio",
        "message": "上传接口框架已就绪，具体存储与 file_id 逻辑待实现",
    }
