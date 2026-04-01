# CyberBlog — Binary Exploitation & Security Research

A minimalist developer blog for cybersecurity and binary exploitation research, built with **React + Vite + Tailwind CSS**.

## Features

- **Dark/Light Mode** — Defaults to dark mode, persistent across sessions
- **Markdown Blog Posts** — All posts stored in `client/src/content/blog/*.md`
- **Syntax Highlighting** — Code blocks highlighted via `rehype-highlight` (GitHub-style theme)
- **Tag System** — Filter posts by `pwn`, `ctf`, `reverse-engineering`, `heap`, etc.
- **Table of Contents** — Auto-generated TOC sidebar on article pages
- **Reading Time** — Estimated reading time per article
- **Copy Code Button** — One-click copy for all code blocks
- **GitHub Pages Ready** — Includes GitHub Actions workflow for automatic deployment

## Design

**Hacker Zine** aesthetic — Underground Zine Culture × Technical Documentation

- **Colors**: GitHub Dark palette (`#0d1117` bg, `#c9d1d9` text, `#58a6ff` accent)
- **Typography**: IBM Plex Mono (headings/code) + IBM Plex Sans (body)
- **Layout**: Two-column (article list + sidebar) with responsive mobile design

## Project Structure

```
cyber-blog/
├── client/
│   ├── src/
│   │   ├── content/
│   │   │   └── blog/           ← Your Markdown blog posts go here
│   │   │       ├── my-post.md
│   │   │       └── ...
│   │   ├── components/
│   │   │   ├── Header.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── TagPill.tsx
│   │   ├── pages/
│   │   │   ├── Home.tsx        ← Article list with tag filter
│   │   │   ├── PostDetail.tsx  ← Article reader with TOC
│   │   │   ├── Tags.tsx        ← Tag index & tag filter pages
│   │   │   └── About.tsx       ← About page
│   │   ├── lib/
│   │   │   └── posts.ts        ← Markdown loader & utilities
│   │   └── contexts/
│   │       └── ThemeContext.tsx ← Dark/light theme
│   └── index.html
├── src/
│   └── content/
│       └── blog/               ← Source markdown files (copy to client/src/content/blog/)
├── .github/
│   └── workflows/
│       └── deploy.yml          ← GitHub Actions deployment
└── README.md
```

## Writing a New Blog Post

Create a new `.md` file in `client/src/content/blog/`:

```markdown
---
title: "My Post Title"
date: "2025-12-01"
tags: ["pwn", "ctf", "binary-exploitation"]
description: "A brief description of the post."
---

# My Post Title

Your content here...
```

### Available Tags (color-coded)

| Tag | Color |
|-----|-------|
| `pwn` | Red |
| `ctf` | Blue |
| `binary-exploitation` | Red |
| `reverse-engineering` | Purple |
| `heap` | Orange |
| `rop` | Yellow |
| `writeup` | Green |
| `malware-analysis` | Purple |
| `web-security` | Blue |
| `crypto` | Yellow |
| `forensics` | Green |

## Development

```bash
# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview
```

## GitHub Pages Deployment

### Option 1: Automatic (GitHub Actions)

1. Push your code to GitHub
2. Go to **Settings → Pages → Source** → select **GitHub Actions**
3. Every push to `main` will automatically deploy

### Option 2: Manual

```bash
pnpm build
# Upload dist/public/ to your hosting provider
```

### Custom Domain

1. Add a `CNAME` file to `client/public/` with your domain
2. Configure DNS as per GitHub Pages documentation
3. Enable HTTPS in repository settings

### Base Path Configuration

If deploying to `username.github.io/repo-name/`, update the `BASE_URL` in `.github/workflows/deploy.yml`:

```yaml
BASE_URL: /your-repo-name
```

## Tech Stack

- **Framework**: React 19 + Vite 7
- **Styling**: Tailwind CSS 4
- **Markdown**: `react-markdown` + `remark-gfm`
- **Syntax Highlighting**: `rehype-highlight` (highlight.js)
- **Routing**: Wouter
- **Fonts**: IBM Plex Mono + IBM Plex Sans

## License

MIT — All blog content is for educational purposes only.
