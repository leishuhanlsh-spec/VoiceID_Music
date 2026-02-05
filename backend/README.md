# 声纹识曲后端（VoiceID Music API）

基于 FastAPI 的声纹对比与歌手识别 API，当前为**框架阶段**，业务逻辑占位未实现。

## 结构

- `app/main.py` - 应用入口，CORS、路由挂载
- `app/config.py` - 配置（环境变量 / .env）
- `app/api/` - 健康检查、上传、人声分离、特征提取、声纹对比
- `app/core/` - 音频处理、特征提取（占位）
- `app/utils/` - 输入校验
- `models/` - 预训练模型目录（预留）

## 本地运行

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate   # Windows
# source .venv/bin/activate  # Linux/macOS
pip install -r requirements.txt
# 可选：复制 env.example 为 .env 后修改
# cp env.example .env
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API 文档: http://localhost:8000/docs  
- 健康检查: http://localhost:8000/api/health  

## Docker

```bash
docker build -t voiceid-backend .
docker run -p 8000:8000 voiceid-backend
```

## 接口一览（当前均为占位）

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/health | 健康检查 |
| POST | /api/upload | 音频上传 |
| POST | /api/vocal/separate | 人声分离 |
| POST | /api/features/extract | 声纹特征提取 |
| POST | /api/compare | 声纹对比（双音频） |

详见 `/docs` 或 `/redoc`。
