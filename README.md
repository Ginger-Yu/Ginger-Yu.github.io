# Ginger Yu · 个人网站与 SEO/GEO 实验站

基于 **Astro 5 + Tailwind CSS v4** 构建，灵感参考 **Astro Theme Pure** 简约通透风格。站点定位为个人品牌主页、交互式作品集、Obsidian 驱动的数字花园以及 **SEO / GEO 长期实验场**。

---

## 一、日常用 Obsidian 写作与多平台同步流程

### 1. 用 Obsidian 直接打开文章目录
文章全部存放在 `src/content/blog/` 目录下，使用标准 Markdown + YAML Frontmatter。
你可以直接在 Obsidian 中打开 `src/content/blog/`（或将整个仓库目录作为 Vault），新建一篇 `.md` 文件即可自动发布到博客。

### 2. 新建文章模板（复制即用）
```markdown
---
title: "你的文章标题（建议 18–35 字，包含核心搜索词）"
description: "一句话摘要（建议 60–120 字，会同时用于列表卡片、Meta Description 与 GEO 摘要）"
pubDate: 2026-12-08
category: "SEO / GEO 实验"
tags: ["SEO与GEO", "内容增长"]
featured: false
channels: ["个人博客", "公众号", "小红书"]
takeaways:
  - "核心结论 1（独立成句，便于读者速读与 AI 引用）"
  - "核心结论 2"
  - "核心结论 3"
---

这里开始写正文……
```

> **多平台同步小技巧**：文章发布后，每篇博文页面底部都有一个折叠的「SEO / GEO 页面自检 & 公众号/小红书同步助手」，点击**「复制纯净 Markdown」**即可一键粘贴到 `mdnice` / `doocs/md` 排版发公众号，或按要点拆解为小红书图卡。

---

## 二、SEO & GEO 实验基础设施一览

| 实验模块 | 文件位置 | 作用 |
|---|---|---|
| TDK / Canonical / OG / JSON-LD | `src/components/SEOHead.astro` | 注入 `Person`、`WebSite`、`BlogPosting`、`BreadcrumbList` 结构化数据 |
| 爬虫抓取规则 | `public/robots.txt` | 显式开放 Googlebot/Bingbot/Baiduspider 以及 GPTBot/PerplexityBot/ClaudeBot |
| LLM 站点索引（GEO） | `src/pages/llms.txt.ts` | 构建时自动生成 `/llms.txt`，汇总作者定位、作品集与文章核心结论 |
| 站点地图 | `astro.config.mjs` | 通过 `@astrojs/sitemap` 自动生成 `/sitemap-index.xml` |
| RSS 订阅 | `src/pages/rss.xml.ts` | 自动生成 `/rss.xml` |

---

## 三、本地预览与部署到 GitHub Pages

### 本地开发预览
```bash
npm install
npm run dev
```
打开浏览器访问终端输出的地址（默认 `http://localhost:4321`）。

### 部署到 GitHub Pages（免费托管）
1. 在 GitHub 上新建仓库：
   - **推荐**：命名为 `<你的GitHub用户名>.github.io`（根路径部署，最利于 SEO）。
   - 或者普通仓库名（如 `personal-site`），此时需要把 `.github/workflows/deploy.yml` 里的 `BASE_PATH` 改为 `/personal-site`。
2. 修改 `src/site.config.ts` 中的 GitHub / 公众号 / 小红书链接，以及 `public/robots.txt` 与 `astro.config.mjs` 中的真实域名。
3. 推送代码到 `main` 分支：
   ```bash
   git init
   git add .
   git commit -m "init: personal site v1"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
4. 在 GitHub 仓库的 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，等待 1 分钟自动部署完成即可访问！
