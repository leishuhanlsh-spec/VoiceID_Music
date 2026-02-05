"""
应用配置，从环境变量加载。
"""

from functools import lru_cache
from typing import List

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    """应用配置，支持 .env 与环境变量。"""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=False,
        extra="ignore",
    )

    # 应用
    app_name: str = "VoiceID Music API"
    debug: bool = False

    # 服务
    host: str = "0.0.0.0"
    port: int = 8000

    # CORS 允许的源，逗号分隔
    cors_origins: str = "*"

    # 上传与安全
    max_upload_size_mb: int = 100
    allowed_audio_extensions: List[str] = [".mp3", ".wav", ".m4a"]

    # 临时文件目录（处理完成后清理）
    temp_dir: str = "/tmp/voiceid"

    @property
    def max_upload_bytes(self) -> int:
        return self.max_upload_size_mb * 1024 * 1024

    @property
    def cors_origins_list(self) -> List[str]:
        if self.cors_origins.strip() == "*":
            return ["*"]
        return [o.strip() for o in self.cors_origins.split(",") if o.strip()]


@lru_cache
def get_settings() -> Settings:
    """获取单例配置。"""
    return Settings()
