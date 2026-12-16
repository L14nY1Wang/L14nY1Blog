# L14nY1 // PROTOCOL

> Arknights: Endfield dual-theme industrial engineering AI Infra blog.

A production-ready AI Infra engineering blog built with **Next.js 16 (App Router)**, **React 19**, **Tailwind CSS v4**, **TypeScript**, and **MDX**. Designed around an Arknights: Endfield-inspired industrial aesthetic with two first-class themes: a **Light Blueprint** workspace (default) and a **Dark Tactical Terminal** mode.

---

## Key Features

- **Dual Theme System** — Light Blueprint default with a Dark Tactical Terminal toggle (persisted, no flash on load).
- **ZH / EN i18n** — Full bilingual UI and content routing with graceful fallback when a translation is missing.
- **MDX Content Pipeline** — Typed frontmatter, custom components, and syntax-highlighted code blocks.
- **KaTeX** — Inline and block math rendering.
- **Shiki Dual-Theme + Diff + Copy** — Syntax highlighting that matches both themes, plus diff highlighting and one-click copy.
- **Dynamic Dual-Theme Mermaid Diagrams** — Architecture and flow diagrams that re-render correctly in Light and Dark modes.
- **Cmd+K Terminal Command Palette** — Keyboard-first navigation, search, and theme/language switches.
- **Giscus Dual-Theme Comments** — GitHub Discussions-powered comments that follow the active theme.
- **Upstash Redis View Counter** — Serverless page views with graceful local in-memory fallback when Redis is not configured.
- **Dynamic `/api/og` Cards** — Per-post Open Graph images generated at the edge/runtime.
- **RSS, Sitemap, Robots** — `rss.xml` (supports `?locale=en`), `sitemap.xml`, and `robots.txt` generated automatically.

---

## Local Development

```bash
pnpm install
pnpm dev
pnpm typecheck
pnpm lint
pnpm build
```

Open `http://localhost:3000` after `pnpm dev`.

| Command | Purpose |
| --- | --- |
| `pnpm dev` | Start the local dev server |
| `pnpm typecheck` | Run TypeScript type checking |
| `pnpm lint` | Run ESLint |
| `pnpm build` | Production build |

---

## Content Authoring

Posts live in:

```text
content/posts/zh/*.mdx
content/posts/en/*.mdx
```

The file name is the slug. Keep the same slug in both locales so language switching works; if an English (or Chinese) translation is absent, the site falls back gracefully to the available locale.

### Frontmatter

```mdx
---
title: "Building a Resilient Inference Pipeline"
summary: "A practical guide to queueing, backpressure, and observability."
date: "2026-12-01"
updated: "2026-12-10"
category: "Inference & Serving"
tags: ["Inference", "KV-Cache", "Scheduling"]
featured: true
draft: false
code: "DOC-004"
---
```

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | `string` | Yes | Post title |
| `summary` | `string` | Yes | SEO description and card summary |
| `date` | `string` | Yes | ISO date, e.g. `2026-12-01` |
| `updated` | `string` | No | Optional last-updated ISO date |
| `category` | `string` | Yes | Primary topic category |
| `tags` | `string[]` | No | Used for tags and filtering (default `[]`) |
| `featured` | `boolean` | No | Highlighted on homepage when `true` |
| `draft` | `boolean` | No | Hidden from production when `true` |
| `code` | `string` | No | Industrial dossier index, e.g. `DOC-004` |
| `cover` | `string` | No | Optional cover image path |

### MDX Components

```mdx
<Callout type="warning" title="Capacity note">
  This queue is unbounded by default. Add a max length before production.
</Callout>

<MetricGrid
  columns={3}
  items={[
    { label: "P99 Latency", value: "184", unit: "ms", delta: "-12%" },
    { label: "Throughput", value: "2.4k", unit: "req/s", delta: "+8%" },
    { label: "GPU Util", value: "87%", delta: "+3%" },
  ]}
/>
```

- `<Callout />` — `type` supports `note | tip | warning | spec`.
- `<MetricGrid />` — compact KPI telemetry tiles; `unit`, `delta`, and `columns` (`2 | 3 | 4`) are optional.

---

## Environment Variables

Copy `.env.example` to `.env.local` and fill in what you need. Everything except `NEXT_PUBLIC_SITE_URL` is optional—the app degrades gracefully.

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com

# Upstash Redis (view counter); falls back to local memory when omitted
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Giscus comments
NEXT_PUBLIC_GISCUS_REPO=
NEXT_PUBLIC_GISCUS_REPO_ID=
NEXT_PUBLIC_GISCUS_CATEGORY=
NEXT_PUBLIC_GISCUS_CATEGORY_ID=
```

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Yes | Canonical site URL for metadata, OG, RSS, and sitemap |
| `UPSTASH_REDIS_REST_URL` | No | Upstash Redis REST endpoint for view counts |
| `UPSTASH_REDIS_REST_TOKEN` | No | Upstash Redis REST token |
| `NEXT_PUBLIC_GISCUS_*` | No | Giscus repo, repo ID, category, and category ID |

Without Redis credentials, the view counter uses an in-process memory store suitable for local development. Without Giscus settings, the comments section is hidden.

---

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in Vercel; the framework preset is auto-detected as **Next.js**.
3. Add the environment variables above in **Project Settings → Environment Variables** (set `NEXT_PUBLIC_SITE_URL` to your production domain).
4. Deploy. Build command is `pnpm build`; install command is `pnpm install`.

If you enable Giscus, make sure the repository is public and the Discussions feature is turned on, then copy the IDs from [giscus.app](https://giscus.app).

---

## License

MIT
