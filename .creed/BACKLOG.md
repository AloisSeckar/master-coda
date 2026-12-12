# AgentCreed Backlog

<!-- ↓↓↓ agentcreed ↓↓↓ -->

This file is used to collect tasks for the project codebase discovered during development (e.g. refactoring, duplicated or unused code, bugs, missing tests, missing or outdated documentation, changes out of the current task scope). Findings about agent instructions belong in `SUGGESTIONS.md`.

This file holds pending tasks only, as a numbered list. Resolved items are deleted, never marked as done. When resolved items are deleted, the remaining items are renumbered.

<!-- ↑↑↑ agentcreed ↑↑↑ -->

1. Add a test suite covering article list filters and the external feed fallback. The repository has no test script or tracked test suite.
2. Replace the repeated `NavigationArticleListExternal` blocks in `app/pages/index.vue` with a data-driven list while preserving each feed's labels and links.
3. Review the relocation notices in `AINews.md` and `CodaDigest.md`. Neither is reachable from `README.md` or `ARCHITECTURE.md`. Decide whether to link them or retire them.
4. Review the global styles below the Tailwind article link in `app/assets/css/coda-tailwind.css` and identify what to remove. The original note said: "this seriously needs to be eradicated..."
5. Investigate how to infer `Article` in `shared/utils/types.ts` from the `articles` collection in `content.config.ts` instead of maintaining a separate type.
