# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

A freshly scaffolded Vite + React 19 + TypeScript app (from the official `create-vite` React-TS template) intended to become a blog. `src/App.tsx` still contains the template's placeholder page; no routing, data layer, or blog content exists yet.

## Commands

- `npm run dev` — start the Vite dev server with HMR
- `npm run build` — type-check (`tsc -b`) and then produce a production build in `dist/`
- `npm run lint` — run ESLint over the repo
- `npm run preview` — serve the built `dist/` locally

No test runner is configured.

## Architecture and tooling notes

- Entry: `index.html` → `src/main.tsx` (mounts `<App />` inside `StrictMode` on `#root`, imports global `src/index.css`) → `src/App.tsx` (imports `src/App.css`).
- Assets: files imported from `src/assets/` are bundled and hashed by Vite; files in `public/` are served from the root path unchanged (e.g. `/icons.svg#github-icon` is an SVG sprite referenced via `<use href>`).
- TypeScript uses project references: `tsconfig.json` points to `tsconfig.app.json` (code in `src/`, browser target) and `tsconfig.node.json` (`vite.config.ts`). `noEmit` is on; Vite does the transpiling and `tsc -b` only type-checks.
- Compiler settings that affect how code must be written:
  - `verbatimModuleSyntax` — type-only imports must use `import type { ... }`.
  - `erasableSyntaxOnly` — no `enum`, `namespace`, or constructor parameter properties; use union types / plain objects instead.
  - `allowImportingTsExtensions` — local imports may include the `.tsx` extension (as `main.tsx` does).
  - `noUnusedLocals` / `noUnusedParameters` — unused code fails `npm run build`.
- ESLint (flat config, `eslint.config.js`) uses `typescript-eslint` recommended (not type-aware), `eslint-plugin-react-hooks` (Rules of Hooks, exhaustive deps), and `eslint-plugin-react-refresh` (component files should only export components so HMR works).
- React Compiler is not enabled.
