"""
声纹识曲后端入口。

提供 RESTful API：健康检查、音频上传、人声分离、声纹特征提取、声纹对比。
"""

import logging
from contextlib import asynccontextmanager
from pathlib import Path

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app import __version__
from app.config import get_settings
from app.api import health, upload, vocal, features, compare

# 配置日志
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger(__name__)


@asynccontextmanager
async def lifespan(app: FastAPI):
    """应用生命周期：启动时创建临时目录，关闭时清理。"""
    settings = get_settings()
    temp_path = Path(settings.temp_dir)
    temp_path.mkdir(parents=True, exist_ok=True)
    logger.info("临时目录就绪: %s", temp_path)
    yield
    # 关闭时可选：清理临时文件（当前仅占位）
    logger.info("应用关闭")


def create_app() -> FastAPI:
    """创建并配置 FastAPI 应用。"""
    settings = get_settings()
    app = FastAPI(
        title=settings.app_name,
        version=__version__,
        description="声纹对比与歌手识别 API，支持音频上传、人声分离、声纹特征提取与相似度计算。",
        docs_url="/docs",
        redoc_url="/redoc",
        openapi_url="/openapi.json",
        lifespan=lifespan,
    )

    # CORS
    app.add_middleware(
        CORSMiddleware,
        allow_origins=settings.cors_origins_list,
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    # 路由
    app.include_router(health.router, prefix="/api", tags=["健康检查"])
    app.include_router(upload.router, prefix="/api", tags=["音频上传"])
    app.include_router(vocal.router, prefix="/api", tags=["人声分离"])
    app.include_router(features.router, prefix="/api", tags=["声纹特征"])
    app.include_router(compare.router, prefix="/api", tags=["声纹对比"])

    return app


app = create_app()
