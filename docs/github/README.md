# Playful Tasks Documentation

This folder is the GitHub-facing documentation hub for the repository. It focuses
on how to use, develop, test, and release the app without pulling in the older
project-planning material.

## Project Overview

Playful Tasks is a static, browser-based to-do board built with Next.js,
TypeScript, and Tailwind CSS. Tasks are stored locally in the user's browser, so
the app works without accounts, a backend, or a database.

## Quick Start

1. Install dependencies with `npm install`.
2. Start the dev server with `npm run dev`.
3. Open `http://localhost:3000` in the browser.

## Available Scripts

- `npm run dev` - start the development server.
- `npm run build` - create the static production build.
- `npm run start` - serve the built app locally.
- `npm run lint` - run ESLint.
- `npm run typecheck` - run the TypeScript compiler in no-emit mode.
- `npm run format:check` - verify Prettier formatting.
- `npm test` - run Vitest.
- `npm run test:coverage` - run Vitest with coverage.
- `npm run test:e2e` - run the Playwright end-to-end suite.
- `npm run test:e2e:firefox` - run the Firefox Playwright project.

## What The App Does

- Create, edit, complete, reactivate, and delete tasks.
- Filter tasks by all, active, or completed.
- Switch between cards and kanban views.
- Switch between light and dark themes, with system preference support.
- Persist tasks and preferences in `localStorage`.
- Show undo feedback after delete.

## Architecture At A Glance

The app uses a thin route layer and keeps logic split into focused modules:

- `src/app/` for route and layout composition.
- `src/components/` for UI components.
- `src/hooks/` for state and browser orchestration.
- `src/services/` for browser storage access.
- `src/utils/` for pure validation and transformation helpers.
- `src/types/` for shared domain types.
- `src/constants/` for reused static values.

## Storage And Safety

Tasks live only in the browser. If storage is cleared, the data is gone. The app
validates stored payloads before use and avoids reading browser APIs during server
rendering.

## Testing

The repository includes unit tests, integration tests, and Playwright E2E coverage.
Run the full local verification set before release changes:

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
npm run test:coverage
npm run build
npm run test:e2e
```

## Deployment

The production build is a static export written to `out/`. Any static host that can
serve those files is suitable for deployment.

## Related Files

- [Repository README](../../README.md)
- [Package scripts](../../package.json)
- [App shell](../../src/app/page.tsx)
- [Task board UI](../../src/components/task/TaskBoard.tsx)
- [Task state hook](../../src/hooks/useTasks.ts)
- [Task storage service](../../src/services/task-storage.service.ts)

## Notes

The older planning documents are intentionally not part of this hub. This page is
the main documentation entrypoint for GitHub users and contributors.