# playwright-typescript-framework

A test automation framework built with [Playwright](https://playwright.dev/) and TypeScript, testing public demo applications end to end: UI tests against the [Sauce Demo](https://www.saucedemo.com) shop and API tests against the [Restful Booker](https://restful-booker.herokuapp.com) service.

## Why this exists

This repo is a living portfolio piece: it demonstrates how I structure a maintainable test framework — page objects, typed API clients, fixtures, lint/type safety, and CI with published results — against targets anyone can access.

## Project layout

```
tests/
  ui/        Browser tests (Playwright page objects) against Sauce Demo
playwright.config.ts
```

## Quickstart

Requires Node.js 20+.

```bash
npm install
npx playwright install chromium
npm test            # all projects
npm run test:ui     # browser tests only
npm run typecheck   # strict TypeScript check
npm run lint        # eslint
```

The HTML report is written to `playwright-report/` after a run (`npx playwright show-report` to open it).

## Status

- [x] Project scaffold: TypeScript, Playwright config, lint/format, smoke test
- [ ] CI on every push with a published HTML report
- [ ] UI test suite: login, inventory, cart, checkout
- [ ] API test suite: auth + booking CRUD
