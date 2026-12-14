# Clayverse platform architecture

This document describes the routed learning platform introduced in milestone M1.

## Stack

- React 19 + TypeScript + Vite 8
- Tailwind CSS 3.4 with the existing token layer, extended with an original teal/emerald accent
- React Router 7 for real URLs
- Motion for interaction, Lucide for icons
- Express 5 (`server.ts`) for server-side AI features
- Markdown content loaded at build time with `import.meta.glob`

## Routes

| Route | Page | Purpose |
| --- | --- | --- |
| `/` | Home | Editorial landing page and guided scroll |
| `/tracks` | Tracks | All learning tracks |
| `/tracks/:trackSlug` | Track | Courses inside one track |
| `/courses/:courseSlug` | Course | Chapters and lesson list |
| `/articles/:articleSlug` | Article | Three-column reading layout with TOC and prev/next |
| `/practice` | Practice | Practice catalogue shell (M3) |
| `/glossary` | Glossary | Searchable AI glossary |
| `/resources` | Resources | Curated external resources |
| `/interview` | Interview | Clay interviewer overview (M4 wiring) |
| `/dashboard` | Dashboard | Progress shell (M5) |
| `/bookmarks` | Bookmarks | Saved items shell (M5) |
| `/login` | Login | Account status page (M5) |
| `/about` | About | Mission and platform notes |
| `*` | 404 | Friendly not-found page |

`vercel.json` already rewrites all paths to `index.html`, so client routes work on Vercel without extra configuration.

## Content model

Articles are Markdown files:

```text
src/content/<lang>/<trackSlug>/<courseSlug>/<articleSlug>.md
```

Example: `src/content/en/ai-foundations/ai-fundamentals/what-is-ai.md`.

Each file starts with flat frontmatter:

```yaml
---
title: What is Artificial Intelligence?
description: A plain-language introduction.
chapter: AI Basics
chapterOrder: 1
order: 1
difficulty: Beginner
tags: ai basics, foundations
updatedAt: 2026-11-02
---
```

- `chapter` and `chapterOrder` group lessons into chapters.
- `order` sorts lessons inside a chapter.
- `difficulty` must be `Beginner`, `Intermediate`, or `Advanced`.
- `tags` is a comma-separated list.
- `updatedAt` is an ISO date used for the "Updated" label.

Track and course titles/descriptions live in `src/lib/content/catalog.ts` so the hierarchy can be edited without touching articles.

### Translation and fallback

- Supported content folders: `en`, `hi`, `te`, `mr`, `ta`, `ur`, `roman_ur`, `hinglish`.
- The `hyd` picker alias resolves to `hinglish`.
- If an article is missing in the requested language, the English file is used and the article page shows a visible fallback notice.
- Urdu sets `document.dir = "rtl"` through the existing language provider.

### Markdown support in M1

`src/components/content/MarkdownBody.tsx` renders headings, paragraphs, lists, blockquotes, inline code/links/bold, and fenced code blocks (using the existing `CodeSnippetBlock`). M2 replaces the block parser with a full Markdown pipeline, syntax highlighting, and richer embeds.

## Design system

- Existing white/minimal identity is preserved.
- New chrome uses an original teal/emerald palette (`teal-*`, `emerald-*`) rather than copying another site's branding.
- Shared primitives: `Button`, `Card`, `PageState` (`EmptyState`, `ErrorState`, `PageSkeleton`, `PageHeader`).
- `AppShell` owns the skip link, sticky navbar, main landmark, route scroll reset, and footer.
- The homepage keeps its scroll-progress rail; its milestones now match sections that actually exist.

## TypeScript status

`npm run lint` runs `tsc --noEmit`. Global `strict` is not enabled yet: a measurement found **13,649** strict-mode errors across the legacy component/data files. Flipping the flag now would block every milestone and risk regressions.

Plan: keep new code strict-compatible, then migrate in a dedicated pass (oldest data/view files first) once M5 lands. The README badge no longer claims strict mode is active.

## Milestones

- **M1 (done):** routing, app shell, responsive navigation, typed content system, seed articles, glossary, resources, page states, docs.
- **M2:** full article renderer, TOC/search, 3+ tracks and 15+ articles, per-page SEO, Cmd/Ctrl+K palette.
- **M3:** practice catalogue, filters, problem detail, judge adapter, 30 items.
- **M4:** secured Clay interviewer endpoints, provider adapter, validation, scorecards.
- **M5:** Firebase auth, Firestore schema/rules, dashboard, bookmarks, progress.
- **M6:** accessibility audit, SEO polish, PWA, performance, final docs.
