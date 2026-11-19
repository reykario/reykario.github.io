# reynald-personal-website

Personal site and blog, built with [Astro](https://astro.build) and hosted free on GitHub Pages at https://reykario.github.io.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs static site to dist/
```

## Edit your info

Everything about you (bio, links, experience, skills, projects) lives in `src/data/profile.ts`.
Put your resume at `public/resume.pdf` and an optional social preview image at `public/og-default.png` (1200×630).

## Write a blog post

Create `src/content/blog/my-post-slug.md`:

```md
---
title: My post title
description: One sentence shown in lists, RSS, and link previews.
date: 2026-11-20
tags: [backend, career]
draft: false   # true = visible in `npm run dev` only
---

Write in Markdown here.
```

The file name becomes the URL: `/blog/my-post-slug/`.

## Deploy

Push to `main`. The GitHub Action in `.github/workflows/deploy.yml` builds and publishes the site.
One-time setup: in the repo on GitHub, go to Settings → Pages and set Source to **GitHub Actions**.
