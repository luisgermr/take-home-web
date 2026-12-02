# web

[![CI](https://github.com/luisgermr/take-home-templates/actions/workflows/ci.yml/badge.svg)](https://github.com/luisgermr/take-home-templates/actions/workflows/ci.yml)
[![Coverage Status](https://coveralls.io/repos/github/luisgermr/take-home-templates/badge.svg?branch=main)](https://coveralls.io/github/luisgermr/take-home-templates?branch=main)
[![web](https://img.shields.io/github/v/release/luisgermr/take-home-templates?filter=web-v*&label=web&sort=semver)](https://github.com/luisgermr/take-home-templates/releases?q=web&expanded=true)
![Angular](https://img.shields.io/badge/Angular-21-DD0031?logo=angular&logoColor=white) ![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white) ![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white) ![code style: prettier](https://img.shields.io/badge/code_style-prettier-ff69b4?logo=prettier&logoColor=white)

Angular 21: standalone components, signals, OnPush, zoneless, new control flow (enforced by ESLint).
Architecture and conventions: see the [root README](../README.md).

```bash
npm ci
npm start                 # http://localhost:4200, proxies /api to :3000 (proxy.conf.json)
npm test                  # unit + integration (Vitest)
npm run test:cov
npm run lint && npm run format:check && npm run typecheck
npm run build
```
