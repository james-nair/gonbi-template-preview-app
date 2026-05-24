# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
# From repo root (Turbo orchestration)
pnpm dev              # Start all dev servers concurrently
pnpm build            # Build all packages in dependency order
pnpm build:preview    # Build only the preview app
pnpm build:shared     # Build only the shared package

# Inside packages/shared
pnpm dev              # Watch mode (tsup)
pnpm build            # ESM + CJS + .d.ts declarations

# Inside apps/preview
pnpm dev              # Next.js dev on port 3100
pnpm build            # Static export to out/ (for GitHub Pages)
```

There is no lint script configured at the root. `pnpm test` runs Vitest for `@gonbi/shared` (and any other package that gains a `test` script) via Turbo. TypeScript checking (`tsc --noEmit`) and `pnpm test` both run in CI.

## Architecture

**Monorepo layout** managed by Turbo + pnpm workspaces:
- `packages/shared` — `@gonbi/shared`: Material Design 3 token foundation and theming utilities consumed by every template
- `apps/preview` — Next.js 15 showcase app (port 3100) that displays all templates in iframes
- `template-repos/` — 6 Git submodules, each an independent Next.js 15 app on its own port (3001–3006)

### `@gonbi/shared`

The core of the design system. Key exports:
- `createSiteTheme(palette)` — builds an MUI theme from a 22-token `SitePalette` (MD3 tonal roles); also runs WCAG 2.2 AA contrast validation via `validateSitePalette()`
- Design tokens: `typescale`, `elevation`, `motion`, `shape`, `spacing`, `breakpoints`, `layoutGrid`, `semanticColors`
- Hooks: `useBreakpoint()`, `useBreakpointFlags()` — MD3 window-size classes (compact/medium/expanded mapped to xs/sm/md)

Templates install `@gonbi/shared` from GitHub, but the workspace root uses `pnpm` overrides so local development resolves to the workspace copy.

### Preview App

`apps/preview` uses **Next.js Pages Router** (not App Router). The main page (`pages/index.tsx`) renders a `TemplateSidebar` + `TemplateFrame`. In dev, `TemplateFrame` points iframes at the running template dev servers; in the GitHub Pages build, it points at their static exports. Template metadata (name, port, pages) is hardcoded in a config array in the preview app.

### Template Repos

Each submodule in `template-repos/` is a self-contained Next.js app with its own `package.json`. They share no runtime code except `@gonbi/shared`. They are meant to be independently developed, versioned, and deployed.

## Key Conventions

- **TypeScript strict mode** is on everywhere; `moduleResolution: bundler`.
- **MUI v6 with `sx` prop** for all styling — no CSS modules or styled-components.
- **MD3 breakpoints**: `xs` = compact (mobile), `sm` = medium (tablet), `md` = expanded (desktop). Use these instead of numeric pixel values.
- **Typescale at compact**: components step down one MD3 size level (e.g. `titleLarge` → `titleMedium`) at the `xs` breakpoint.
- Each template must supply a 22-token `SitePalette` and call `createSiteTheme()` — this is the only supported theming path.

## CI / Deployment

- **`ci.yml`** — runs on PRs to `main`: install → `tsc --noEmit` → `pnpm test` → `pnpm build`
- **`deploy-preview.yml`** — pushes to `main` trigger a GitHub Pages deploy; sets `NEXT_PUBLIC_BASE_PATH=/templates` and checks out submodules recursively before building
- **`release.yml`** — manual workflow (restricted to `james-nair`): bumps semver, builds, commits, and tags the release on `main`
