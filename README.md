# ikram-web

Personal site. Markdown posts are the source of truth.

## Stack

- Astro 5 (SSR) + `@astrojs/node` standalone
- Tailwind (Nord palette)
- Posts: pure Markdown in `src/posts/` (remark-toc, rehype-slug, Shiki `nord`)

## Commands

```bash
pnpm install
pnpm dev
pnpm build
pnpm preview   # or: node ./dist/server/entry.mjs
pnpm check
```

Node 20+ (`shell.nix` provides `nodejs_20`).

## Authoring

Add `src/posts/<slug>.md`:

```yaml
---
title: My post
description: Short blurb
date: '2026-01-01'
# last_updated: '2026-01-02'
categories:
  - linux
published: true
# thumbnail: '/img/...'
---
```

- `published: false` hides the post from lists and the slug route.
- Images live under `public/img/…` and are referenced as `/img/…`.
- Slugs `page` and `categories` are reserved under `/blog/`.

## Routes

| Path | Notes |
|------|--------|
| `/` | Home + 5 recent posts |
| `/blog` | Post list page 1 |
| `/blog/page/N` | List page N (`N=1` → `/blog`) |
| `/blog/<slug>` | Post |
| `/blog/categories` | Category index |
| `/blog/categories/<cat>` | Filtered list page 1 |
| `/blog/categories/<cat>/page/N` | Filtered page N |
