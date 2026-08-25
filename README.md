# VoiceID Music（声纹识曲）

基于声纹识别技术（ECAPA-TDNN）的说话人验证工具：上传两段音频，判断是否来自同一人。

## 项目状态

> **v0.1.0 框架版**
>
> - FastAPI 接口骨架、React 前端脚手架与完整设计文档已就绪
> - 核心算法（声纹对比、阈值校准、多说话人检测、人声分离）已完成本地验证，源码整理中，将随后续版本发布

## 核心能力

- **声纹对比（1:1 验证）**：基于 SpeechBrain ECAPA-TDNN 提取说话人特征向量，以余弦相似度判定两段音频是否来自同一人
- **阈值校准**：针对真实中文音频按场景校准判定阈值，输出 high / medium / low 三档置信度，降低误判率
- **多说话人检测**：多人音频自动预警，拒绝无效比对
- **人声分离**：基于 Demucs 从歌曲中分离人声，支持演唱音频的声纹对比
- **声学特征分析**：基频 F0、共振峰、语速、频谱质心、高频能量等维度可视化对比

## 技术栈

| 层 | 技术 |
|----|------|
| 前端 | React + TypeScript + Vite + Tailwind CSS + wavesurfer.js + Zustand |
| 后端 | FastAPI（Python） |
| AI | SpeechBrain ECAPA-TDNN（预训练模型）+ 余弦相似度、Demucs 人声分离 |
| 部署 | Docker |

## 项目结构

```
├── backend/       # FastAPI 后端：健康检查 / 上传 / 人声分离 / 特征提取 / 声纹对比
├── web-app/       # React 前端：音频上传、波形可视化、结果展示
└── docs/          # 设计文档：PRD / 技术设计 / 技术调研 / 开发记录
```

## 快速开始

### 后端

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate   Linux/macOS: source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

- API 文档：http://localhost:8000/docs
- 健康检查：http://localhost:8000/api/health

### 前端

```bash
cd web-app
npm install
npm run dev
```

访问 http://localhost:5173

## 接口一览

| 方法 | 路径 | 说明 |
|------|------|------|
| GET | /api/health | 健康检查 |
| POST | /api/upload | 音频上传 |
| POST | /api/vocal/separate | 人声分离 |
| POST | /api/features/extract | 声纹特征提取 |
| POST | /api/compare | 声纹对比（双音频） |

## 路线图

- **阶段一**：网页版个人工具，提供声纹对比能力（当前阶段）
- **阶段二**：支持 MCP 协议，提供标准化接口便于外部系统集成
- **阶段三**：歌手声纹数据库，实现 1:N 歌手识别（可选）

## 文档

- [docs/PRD.md](docs/PRD.md) - 需求文档
- [docs/TECH_DESIGN.md](docs/TECH_DESIGN.md) - 技术设计
- [docs/RESEARCH.md](docs/RESEARCH.md) - 技术调研
- [docs/AGENTSv1.0.md](docs/AGENTSv1.0.md) / [docs/AGENTSv2.0.md](docs/AGENTSv2.0.md) - 开发记录
