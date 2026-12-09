# AGENTS.md

## Stack & layout
- Angular 22 standalone app with SSR/prerendering, TypeScript, Tailwind CSS v4, Vitest.
- Package manager is **pnpm** (pinned in `package.json`) — do not use npm/yarn; commit `pnpm-lock.yaml`.
- Feature code lives in `src/app/features/<feature>/pages/<page>/`; shared UI in `src/app/shared/components/`. Root shell is `src/app/app.*`, routes in `src/app/app.routes.ts`.
- SSR render modes are declared separately in `src/app/app.routes.server.ts`. Add every new route there too (all routes currently use `RenderMode.Prerender`); the `**` fallback also prerenders.
- All UI copy is Spanish (`<html lang="es">`) — keep new content in Spanish.

## Commands
- Dev server (SSR, live reload): `pnpm start` → http://localhost:4200
- Production build (default config, budgets enforced): `pnpm build` → `dist/clinicainari`
- Dev watch build: `pnpm watch`
- Run built SSR server: `pnpm serve:ssr:clinicainari` → port 4000 or `$env:PORT`
- All tests (one-shot): `pnpm test -- --watch=false`
- Single spec: `pnpm test -- --include src/app/app.spec.ts --watch=false`
- Tests by name: `pnpm test -- --filter "^App" --watch=false`
- No lint script or ESLint is configured. Verify with build + test; format with `pnpm exec prettier --write <files>` (printWidth 100, single quotes, Angular HTML parser).

## Styling quirks
- Tailwind v4, no `tailwind.config.*`; the PostCSS plugin is wired in `.postcssrc.json`. Design tokens (`--color-inari-*`, display/sans fonts) are declared in `src/styles.css` under `@theme`.
- `src/app/features/landing/pages/home/home.css` is imported globally from `src/styles.css`, not through a component `styleUrl`. Add new page CSS to the `@import` list in `src/styles.css` (or use inline Tailwind utility classes).
- Static assets live in `public/` and are served from `/` (e.g. `/inari-emblem.png`).

## Testing notes
- Specs use Vitest globals (`describe`/`it`/`expect`), not Jasmine; `tsconfig.spec.json` provides `vitest/globals`. Tests run in jsdom.
- `ng test` defaults to watch mode in a TTY; always pass `--watch=false` for non-interactive runs.
- `src/app/app.spec.ts` asserts the navbar link `a[aria-label="Clínica Inari, inicio"]`; preserve that attribute when editing `navbar.html`.
