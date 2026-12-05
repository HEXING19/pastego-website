# PasteGo Website

PasteGo for macOS 官方推广落地页源码，基于 React + TypeScript + Vite 构建。

## 特性

- 与 PasteGo 实机视觉一致的交互式演示窗口（主弹窗 `⌃⌥Space`、本地 OCR `⌃⌥O`、独立翻译 `⌃⌥T`）
- 自动读取 `HEXING19/PasteGo-releases` 最新 GitHub Release 下载链接
- 纯静态构建产物（`dist/`），可直接部署于个人主页子路径或 Vercel / GitHub Pages / Cloudflare Pages

## 本地开发与构建

```bash
npm install
npm run dev
npm run build
```

## 链接配置

在 `src/config/siteConfig.ts` 中可修改爱发电购买链接、默认兜底安装包地址等配置。
