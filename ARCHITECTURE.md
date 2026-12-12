# ARCHITECTURE.md

<!-- ↓↓↓ agentcreed ↓↓↓ -->

This file describes the project tech stack, structure and the coding conventions used. Rules for handling this file are defined in [AGENTS.md](./AGENTS.md).

<!-- ↑↑↑ agentcreed ↑↑↑ -->

## Overview

Master Coda is a Czech programming blog. Its home page combines recent local articles with links from external Nuxt, Java and Coda feeds.

## Tech Stack

| Category | Technology |
| --- | --- |
| Language and runtime | TypeScript, Vue single-file components and Node.js |
| Framework | Nuxt 4 and Vue 3, extended with the `nuxt-ignis` layer |
| Content | Nuxt Content 3, Markdown and a Zod schema |
| State | Pinia and Nuxt `useState` |
| Presentation | Nuxt UI preset and Tailwind CSS |
| Tooling | pnpm and ESLint with Nuxt's generated configuration |
| Deployment | Nitro with the Netlify preset |

## Architecture

`app/app.vue` wraps `NuxtPage` with the site header and footer. It awaits `useArticleLinkStore().fetchArticles()` during setup. The store skips fetching when it already holds local articles.

- `content.config.ts` defines the `articles` page collection from `article/*`. The store queries it by descending `date` and excludes hidden articles from recent, category, tag and series lists.
- The article page uses `useAsyncData` to query the collection by route path. It passes the result to `ContentRenderer` and displays notices for `wip` and `unchecked` posts.
- `GET /api/external-articles` fetches feeds from `alois-seckar.cz` in parallel. The server caches each feed in memory for one hour. If a refresh fails, it returns the previous items or an empty list for that feed.
- `useFunStore` manages the current image index separately, using local data from `data/fun.ts`.

`nuxt.config.ts` marks article, category and tag route families as static. It uses the first eight characters of `COMMIT_REF` or `local` in the build asset path.

## Key Directories

- `app/pages/` defines routes. `app/components/` contains site components, including `content/` for Markdown and `navigation/` for article lists and links.
- `app/composables/` holds stores and page metadata helpers. `app/assets/css/` holds the site stylesheet.
- `content/article/` contains Markdown posts. `public/img/` holds article and gallery images.
- `data/` contains gallery data. `shared/utils/` contains shared types.
- `server/api/` contains Nitro request handlers.

## Entry Points

| Entry | Source |
| --- | --- |
| Application shell | `app/app.vue` |
| Home | `app/pages/index.vue` |
| Article | `app/pages/article/[article].vue` |
| Category and tag lists | `app/pages/category/[cat].vue`, `app/pages/tag/[tag].vue` |
| Gallery | `app/pages/fun/index.vue` |
| External feeds | `server/api/external-articles.get.ts` |

## Conventions

- Component filenames use PascalCase. Composable filenames start with `use`. Vue setup scripts use TypeScript.
- Local article links use `/article/` followed by the `file` field. The collection requires `file`, `cat`, `title`, `dscr`, `tags`, `date` and `created`. Optional fields are `edited`, `english`, `wip`, `unchecked` and `hidden`.
- ESLint allows up to four attributes per line on single-line Vue tags and three per line on multiline tags.

## Quick Commands

| Action | Command |
| --- | --- |
| Install locked dependencies | `pnpm install --frozen-lockfile` |
| Start development | `pnpm dev` |
| Lint | `pnpm run eslint` |
| Build | `pnpm build` |
| Run the Node server when `.output/server/index.mjs` exists | `pnpm start` |

`package.json` pins pnpm 12.29.0 and defines no test, format or Git hook scripts. `netlify.toml` requests Node.js 22 and pnpm 10, runs the frozen install followed by the build, and publishes `dist`.

`.github/dependabot.yml` schedules monthly checks for npm dependency updates and groups them together.
