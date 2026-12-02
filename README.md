# Take-home Web · Angular

[![CI](https://github.com/luisgermr/take-home-web/actions/workflows/ci.yml/badge.svg)](https://github.com/luisgermr/take-home-web/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/luisgermr/take-home-web/badge.svg?branch=main)](https://coveralls.io/github/luisgermr/take-home-web?branch=main)
[![Release](https://img.shields.io/github/v/release/luisgermr/take-home-web?sort=semver)](https://github.com/luisgermr/take-home-web/releases)
[![Conventional Commits](https://img.shields.io/badge/Conventional%20Commits-1.0.0-fe5196?logo=conventionalcommits&logoColor=white)](https://www.conventionalcommits.org)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)
![code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4?logo=prettier&logoColor=white)

**Live demo:** https://take-home-web-sigma.vercel.app (backed by the [NestJS API](https://take-home-api-nest.vercel.app/docs))

Front-end template for take-home challenges: Angular 21 with standalone components, signals,
OnPush and zoneless change detection, and the built-in control flow. Works with either backend:
[take-home-api-nest](https://github.com/luisgermr/take-home-api-nest) or
[take-home-api-fastapi](https://github.com/luisgermr/take-home-api-fastapi) (same HTTP contract).

## Quick start

```bash
cp .env.example .env              # API_TARGET=http://localhost:3000 (Nest) or :8000 (FastAPI)
npm ci
npm start                         # http://localhost:4200, /api proxied to API_TARGET
```

With Docker (nginx serves the build and proxies `/api` to `API_HOST_PORT`), against an API running
on the host:

```bash
docker build -t take-home-web .
docker run --rm -p 8080:80 -e API_HOST_PORT=host.docker.internal:3000 take-home-web
# http://localhost:8080 (use :8000 for the FastAPI backend)
```

## Architecture

```
src/app/
├── features/tasks/
│   ├── data/          task.model.ts (API contract), tasks-api.ts (HttpClient adapter)
│   ├── state/         tasks-store.ts: signal store (signal, computed; mutations via methods)
│   ├── ui/            presentational components: input() / output(), no services
│   └── tasks-page.ts  container: connects the store to the UI
├── app.routes.ts      lazy-loaded routes
└── app.config.ts      providers (router, HttpClient with fetch)
```

- **Signals** for all state: the store exposes read-only `computed` signals; components never mutate
  state directly.
- **Standalone + OnPush** everywhere, enforced by ESLint (`prefer-standalone`, `prefer-signals`,
  `prefer-on-push-component-change-detection`, `prefer-inject`, template `prefer-control-flow`).
- **Same-origin API**: the app calls a relative `/api`. The dev server proxies it (`proxy.conf.mjs`
  reads `API_TARGET`) and nginx proxies it in the container (`API_HOST_PORT`), so there is one build
  for every environment and no CORS.

### SOLID, DRY, YAGNI

| Principle             | Where                                                                  |
| --------------------- | ---------------------------------------------------------------------- |
| Single responsibility | API adapter, store and components each do one thing                    |
| Dependency inversion  | Components depend on the store; tests replace the API with a fake      |
| DRY                   | One `run()` helper in the store handles loading/error for every action |
| YAGNI                 | Signals instead of a state library; no UI kit; one feature             |

## Quality

| Check       | Tool                                                     | Command                |
| ----------- | -------------------------------------------------------- | ---------------------- |
| Format      | Prettier                                                 | `npm run format:check` |
| Lint        | ESLint + angular-eslint (+ template accessibility rules) | `npm run lint`         |
| Types       | `tsc --noEmit`, strict                                   | `npm run typecheck`    |
| Unit        | Vitest: signal store with a fake API                     | `npm test`             |
| Integration | Page + components + store + `HttpTestingController`      | `npm test`             |
| Coverage    | V8, lcov → Coveralls                                     | `npm run test:cov`     |

## CI/CD and versioning

- **CI** (GitHub Actions, `.github/workflows/ci.yml`): format, lint, types, tests with coverage
  uploaded to Coveralls, production build and Docker build.
- **Versioning**: [Conventional Commits](https://www.conventionalcommits.org). release-please keeps a
  release PR with CHANGELOG and SemVer bump; merging it tags `vX.Y.Z`, creates the GitHub release
  and pushes `ghcr.io/luisgermr/take-home-web:X.Y.Z`.
- **Deployment (Vercel)**: Angular preset with Git integration (production on `main`, preview per
  PR). `vercel.json` rewrites `/api/*` to the API's production URL (same origin, no CORS) and falls
  back to `index.html` for client routes. Previews also call the production API.
- **Docker**: static build served by nginx (`API_HOST_PORT=api-host:3000`) for any container host.

## Contributing

- Git hooks are installed by `npm ci` (husky): **pre-commit** runs lint-staged (ESLint + Prettier on
  staged files) and **commit-msg** runs commitlint ([Conventional Commits](https://www.conventionalcommits.org)).
- `main` is protected: changes go through a PR with green CI (quality, Docker build and commitlint).
- Dependabot opens weekly grouped updates for npm, GitHub Actions and Docker.

## Configuration

| Variable        | Where             | Example                 |
| --------------- | ----------------- | ----------------------- |
| `API_TARGET`    | dev server (.env) | `http://localhost:3000` |
| `API_HOST_PORT` | nginx container   | `api:3000`              |

`.env.example` is committed; `.env` is git-ignored (`cp .env.example .env`).

## Decisions and trade-offs

- Angular 21, not 22: Angular 22 needs Node ≥ 24.15. Update with `ng update` after upgrading Node.
- Promise-based API adapter (`firstValueFrom`): simple request/response calls; use RxJS streams when
  the challenge needs cancellation or live updates.
- npm lockfile: `@emnapi/core` and `@emnapi/runtime` are optional peers of a build tool that npm
  sometimes drops from the lock (then `npm ci` fails with `Missing: … from lock file`). They are
  declared as devDependencies so every lockfile, including Dependabot's, keeps them.
