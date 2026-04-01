---
title: "GitHub Pages 部署指南：靜態部落格最佳實踐"
date: "2025-08-01"
tags: ["misc", "writeup"]
description: "完整的 GitHub Pages 靜態網站部署指南，包含自訂域名、HTTPS、CI/CD 自動化部署設定。"
---

# GitHub Pages 部署指南：靜態部落格最佳實踐

將你的開發者部落格部署到 GitHub Pages 是最簡單且免費的靜態網站託管方案之一。本文將介紹完整的部署流程與最佳實踐。

## 為什麼選擇 GitHub Pages？

- **免費**：對公開倉庫完全免費
- **自訂域名**：支援自訂域名與 HTTPS
- **CI/CD 整合**：與 GitHub Actions 無縫整合
- **CDN 加速**：全球 CDN 分發

## 基礎設定

### 1. 建立 GitHub Repository

```bash
# 初始化 git 倉庫
git init
git add .
git commit -m "Initial commit"

# 推送到 GitHub
git remote add origin https://github.com/username/blog.git
git push -u origin main
```

### 2. 設定 GitHub Pages

在 Repository Settings → Pages 中：
- Source: `GitHub Actions`（推薦）或 `Deploy from a branch`
- Branch: `gh-pages`（如果使用分支部署）

## GitHub Actions 自動部署

建立 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]
  workflow_dispatch:

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: "pages"
  cancel-in-progress: false

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'pnpm'

      - name: Install pnpm
        run: npm install -g pnpm

      - name: Install dependencies
        run: pnpm install

      - name: Build
        run: pnpm build
        env:
          BASE_URL: /your-repo-name

      - name: Upload artifact
        uses: actions/upload-pages-artifact@v3
        with:
          path: ./dist

  deploy:
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    runs-on: ubuntu-latest
    needs: build
    steps:
      - name: Deploy to GitHub Pages
        id: deployment
        uses: actions/deploy-pages@v4
```

## Vite 設定（Base Path）

當部署到 `username.github.io/repo-name/` 時，需要設定 base path：

```typescript
// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: process.env.BASE_URL || '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
  },
});
```

## 自訂域名設定

### 1. 在 GitHub Pages 設定自訂域名

在 Repository Settings → Pages → Custom domain 填入你的域名。

### 2. DNS 設定

對於 Apex 域名（example.com）：

```
A     @     185.199.108.153
A     @     185.199.109.153
A     @     185.199.110.153
A     @     185.199.111.153
```

對於子域名（blog.example.com）：

```
CNAME   blog    username.github.io
```

### 3. CNAME 檔案

在 `public/` 目錄建立 `CNAME` 檔案：

```
blog.example.com
```

## 效能優化

### 圖片優化

```bash
# 使用 imagemin 壓縮圖片
pnpm add -D vite-plugin-imagemin
```

### 代碼分割

```typescript
// 使用動態 import 進行代碼分割
const PostDetail = lazy(() => import('./pages/PostDetail'));
```

### 預渲染

對於 SEO 重要的頁面，考慮使用預渲染：

```bash
pnpm add -D vite-plugin-prerender
```

## 常見問題

| 問題 | 解決方案 |
|------|---------|
| 404 on refresh | 設定 `404.html` 重定向到 `index.html` |
| Assets 路徑錯誤 | 確認 `base` 設定正確 |
| HTTPS 不生效 | 等待 DNS 傳播（最多 24 小時） |
| 部署失敗 | 檢查 Actions 日誌，確認 build 步驟 |

## 結語

GitHub Pages 是部署靜態部落格的絕佳選擇。配合 GitHub Actions 的 CI/CD，每次 push 到 main 分支都會自動部署，讓你專注於內容創作。

---

*本文假設你使用 Vite + React 技術棧，其他框架的設定可能略有不同。*
