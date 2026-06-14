# Playful Tasks

A static, browser-based to-do board built with Next.js, TypeScript, and Tailwind CSS.
Tasks will be stored locally in the user's browser without accounts or a backend.

## Preview

![Playful Tasks landing page](public/images/landing-page.png)

## Requirements

- Node.js 20.9 or newer
- npm

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run lint
npm run typecheck
npm run format:check
npm test
npm run test:coverage
npm run test:e2e
npm run build
```

Playwright E2E uses the current static export in `out/`, so run `npm run build`
before E2E after application changes. Firefox automation is available separately as
`npm run test:e2e:firefox` while its Windows runtime issue remains under investigation.

The production build uses Next.js static export and writes deployable files to `out/`.

## Documentation

Start from [docs/github/README.md](docs/github/README.md) for the GitHub-facing
project documentation.

The older planning material remains in [docs/README.md](docs/README.md), but it is
kept separate from the main documentation entrypoint.

## Current Status

The interactive MVP and Chromium desktop/mobile E2E coverage are implemented. The
remaining work is selecting a static host, deployment, and production smoke testing.
