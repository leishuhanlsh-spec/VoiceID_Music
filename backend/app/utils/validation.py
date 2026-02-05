"""
输入校验工具。

音频格式、大小、扩展名校验；后续可扩展 URL 白名单等。
"""

import logging
from pathlib import Path

from fastapi import UploadFile

logger = logging.getLogger(__name__)


def validate_audio_upload(
    file: UploadFile,
    *,
    max_size: int = 100 * 1024 * 1024,
    allowed_extensions: tuple = (".mp3", ".wav", ".m4a"),
) -> None:
    """
    校验上传的音频文件：类型、大小、扩展名。
    不读取完整内容，仅做头部与元数据校验。
    若校验失败抛出 ValueError。
    """
    if not file.filename:
        raise ValueError("缺少文件名")
    ext = Path(file.filename).suffix.lower()
    if ext not in allowed_extensions:
        raise ValueError(
            f"不支持的音频格式: {ext}，允许: {', '.join(allowed_extensions)}"
        )
    # 注意：file.size 可能不可用（取决于前端/代理），实际大小可在读取时再校验
    if hasattr(file, "size") and file.size is not None and file.size > max_size:
        raise ValueError(f"文件大小超过限制: {max_size // (1024*1024)}MB")
    # 可选：content_type 校验
    if file.content_type and not file.content_type.startswith(("audio/", "application/octet-stream")):
        logger.warning("非常规 Content-Type: %s", file.content_type)
