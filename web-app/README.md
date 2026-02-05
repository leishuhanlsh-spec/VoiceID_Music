# 声纹识曲 - 网页应用

React + TypeScript + Vite + Tailwind CSS，按 PRD / TECH_DESIGN / AGENTS 搭建的声纹对比前端框架。

## 开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
npm run preview   # 预览生产构建
```

## 目录结构

- `src/components/` - AudioUpload、Waveform、ResultDisplay、Controls（占位）
- `src/pages/Home/` - 主页面
- `src/services/` - api.ts、audio.ts
- `src/stores/` - comparison 状态（占位，可接 Zustand）
- `src/styles/` - 样式说明

## 环境变量

- `VITE_API_BASE` - 后端 API 基础路径，默认 `/api`
