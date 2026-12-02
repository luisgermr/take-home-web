# web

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
