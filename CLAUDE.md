# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project overview

Personal portfolio site for Barbara Rivera (UI/UX design + frontend development), built with Vite + React + TypeScript + shadcn/ui + Tailwind CSS. Originally scaffolded/edited via Lovable (see `lovable-tagger` plugin in `vite.config.ts`, active only in dev mode).

## Commands

- `yarn dev` — start the Vite dev server (port 8080)
- `yarn build` — production build
- `yarn build:dev` — build in development mode (keeps the Lovable component tagger active)
- `yarn preview` — preview the production build
- `yarn lint` — run ESLint over the repo
- `yarn test` — run the Vitest suite once
- `yarn test:watch` — run Vitest in watch mode
- Run a single test file: `yarn vitest run src/test/example.test.ts`

Package manager is Yarn (v4, via Corepack/`.yarnrc.yml`) — use `yarn`, not `npm`, when adding dependencies.

## Architecture

- **Single-page app**: `src/App.tsx` sets up `QueryClientProvider`, `TooltipProvider`, and a `react-router-dom` `BrowserRouter` with just two routes — `/` (`src/pages/Index.tsx`) and a catch-all `NotFound`. There is no real routing beyond this; the site is one long scrollable page.
- **Page composition**: `src/pages/Index.tsx` simply stacks section components in order (Hero, About, Education, Skills, Projects, Contact, Footer). Each section lives in `src/components/*Section.tsx` as a self-contained component with its own copy, images, and animations — sections are not parameterized/reused elsewhere, so edits are typically scoped to one section file.
- **UI primitives**: `src/components/ui/` is the shadcn/ui component set (accordion, dialog, carousel, sidebar, etc.), generated per `components.json` (style: default, baseColor: slate, no RSC). Path aliases (`@/components`, `@/lib`, `@/hooks`, `@/components/ui`) are defined in both `components.json` and `vite.config.ts`/`tsconfig.*`. Prefer reusing existing primitives from here over hand-rolling new UI.
- **Styling**: Tailwind CSS with an extended theme in `tailwind.config.ts`. Colors are HSL CSS variables (`--background`, `--primary`, etc., defined in `src/index.css`) plus a custom art-inspired palette (`starry-blue`, `sunflower-gold`, `lavender-swirl`, `sage-green`, `warm-orange`, `cream-canvas`) used for the Van Gogh–themed visual identity. Custom keyframes/animations (`swirl`, `float`, `float-slow`, `twinkle`, `brushstroke`) back the site's animated motifs; `framer-motion` is used directly in components for scroll/entrance animations.
- **Assets**: `src/assets/` holds images per project case study (e.g. `care*.png` for the CareBites case study, `caf*.jpeg`/`cai*.jpeg` for the coffee app, `tree*.png` for another project). Filenames are the only grouping mechanism — check `ProjectsSection.tsx` to see which asset prefixes belong to which project before adding/removing images.
- **Testing**: Vitest + Testing Library + jsdom are configured as dependencies, but there is only a placeholder test (`src/test/example.test.ts`). Playwright is also a dependency but no e2e tests/config exist yet — treat both as available infrastructure, not established conventions to follow.
