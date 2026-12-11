# playwright-typescript-framework

[![CI](https://github.com/JeetBangoria/playwright-typescript-framework/actions/workflows/ci.yml/badge.svg)](https://github.com/JeetBangoria/playwright-typescript-framework/actions/workflows/ci.yml)

A test automation framework built with [Playwright](https://playwright.dev/) and TypeScript, testing public demo applications end to end: UI tests against the [Sauce Demo](https://www.saucedemo.com) shop and API tests against the [Restful Booker](https://restful-booker.herokuapp.com) service. Tests run in CI on every push, and the HTML report is published after each run on `main`.

**Latest report:** https://jeetbangoria.github.io/playwright-typescript-framework/reports/latest/

## Why this exists

This repo is a living portfolio piece: it demonstrates how I structure a maintainable test framework — page objects, typed API clients, fixtures, lint/type safety, and CI with published results — against targets anyone can access.

## Project layout

```
tests/
  ui/        Browser tests against Sauce Demo
    pages/     Page objects (login, inventory, cart, checkout)
    fixtures.ts  Playwright fixtures, e.g. a pre-authenticated inventory page
  api/       REST tests against Restful Booker
    client/    Typed client over Playwright's request fixture
playwright.config.ts  Two projects: `ui` (chromium) and `api` (no browser)
```

## Quickstart

Requires Node.js 20+.

```bash
npm install
npx playwright install chromium
npm test            # all projects
npm run test:ui     # browser tests only
npm run test:api    # API tests only
npm run typecheck   # strict TypeScript check
npm run lint        # eslint
```

The HTML report is written to `playwright-report/` after a run (`npx playwright show-report` to open it).

## What is covered

**UI (Sauce Demo)** — login happy path plus locked-out user, wrong password and empty-field validation; catalog size and both sort directions; cart badge bookkeeping; a full checkout (customer info, price/tax/total consistency, confirmation) and its postal-code validation.

**API (Restful Booker)** — health check, token auth happy/sad paths, a full booking lifecycle (create → read → list filter → PUT update → PATCH partial → delete → 404), and authorization checks on mutating endpoints.

## CI

`.github/workflows/ci.yml` runs on every push to `main` and every pull request: install, lint, typecheck, then the full Playwright suite. The HTML report is uploaded as a build artifact on every run and published to GitHub Pages (`gh-pages` branch, under `reports/latest/`) on each `main` push.

Retries (2) and `test.only` protection are enabled in CI; traces and screenshots are captured on failure.
