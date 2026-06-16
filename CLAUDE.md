# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project context

React 18 + TypeScript + Vite frontend used as the **Lab 4 starter** of an AI workshop (Modulo 2). The lab itself is about generating a `ProductCard` React component (and its tests) with Claude Code — so when working here, expect to be **creating new components and tests**, not refactoring existing UI. `App.tsx` ships intentionally as a minimal "raw" grid (see the `TODO` comment around `App.tsx:30`) that the user will replace with `<ProductCard />`.

The README is in Italian; user-facing strings and existing test names follow suit — match that language when adding to them.

## Commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Vite dev server on http://localhost:5173 |
| `npm run build` | `tsc --noEmit` typecheck **then** `vite build` |
| `npm test` | One-shot Vitest run |
| `npm run test:watch` | Vitest in watch mode |

Run a single test file: `npx vitest run src/App.test.tsx`. Filter by name: `npx vitest run -t "mostra il titolo"`.

## Architecture

**Two-process dev setup, no CORS.** The browser only talks to Vite on `:5173`; Vite proxies `/api/*` to the Express backend (`workshop-starter`, a separate repo) on `:3000` — see `server.proxy` in `vite.config.ts:8`. `src/api.ts` therefore uses a relative path (`fetch('/api/products')`). If the backend isn't running, the UI renders an error banner — that's expected, not a bug.

**Response shape tolerance.** `fetchProducts()` accepts both a raw array and a `{ items: [...] }` envelope (`src/api.ts:10`), because the Lab 1 backend implementation may return either. Preserve that when touching API code.

**Types.** `Product` (`src/types.ts`) is the single source of truth and must stay aligned with the Lab 1 backend schema (`id`, `name`, `price`, optional `category`, `imageUrl`).

**Tests.** Vitest with `jsdom`, globals enabled, `@testing-library/jest-dom` matchers loaded via `src/test/setup.ts` (configured in `vite.config.ts:15`). Mock `fetch` via `vi.stubGlobal` — see `src/App.test.tsx` for the canonical pattern. New component tests should go under `src/components/__tests__/`.

**Styling.** CSS Modules (`*.module.css`) imported as `styles`. `App.module.css` is the reference pattern for any new `ProductCard.module.css`.
