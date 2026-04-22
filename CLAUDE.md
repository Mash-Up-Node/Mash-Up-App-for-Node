# Project Memory

This file intentionally mirrors the repository guidance in `AGENTS.md` so Codex and Claude follow the same workspace rules.

## Project status

- This repository is in migration from a plain Solid + Vite prototype to an Nx-based mobile web workspace.
- The target stack is Nx, SolidJS, TypeScript, vanilla-extract, Vite, Vitest, Playwright, and Capacitor.
- Until the Nx bootstrap lands, avoid deepening one-off prototype infrastructure unless the user explicitly asks for it.
- If a task changes workspace foundations, prefer a clean Nx bootstrap over patching many ad-hoc root configs.

## Package management and commands

- Use `pnpm` for dependencies and scripts.
- Once Nx is present, prefer `pnpm nx ...` over direct tool commands when the task can be scoped to a project.
- Prefer the narrowest validation first. Use affected or project-scoped commands before broad workspace checks.
- Ask before adding new production dependencies unless the task clearly requires them.

## Target architecture

- Keep app-specific code in `apps/*`.
- Keep reusable code in `libs/*`.
- Preserve public entrypoints and avoid deep cross-library imports.
- Prefer feature-oriented libraries over large shared dumping grounds.
- Keep API contracts, mappers, and view models explicit so the mobile UI can swap mock data for real endpoints cleanly.

## SolidJS and TypeScript

- Use Solid primitives and terminology, not React patterns.
- Keep reactivity explicit and minimal.
- Prefer simple typed props, derived state close to usage, and straightforward control flow.
- Preserve strict typing. Avoid broad `any`, unsafe casts, and unnecessary non-null assertions.

## Styling

- Use vanilla-extract for component and page styling by default once it is installed.
- Keep styles colocated with the owning component or route in `*.css.ts`.
- Prefer shared tokens, theme contracts, and reusable recipes over ad-hoc color and spacing values.
- Do not introduce a parallel styling system unless the user explicitly asks for it.

## Testing

- Use Vitest for unit and integration tests.
- Use Playwright for route-level flows, browser behavior, and key mobile-web journeys.
- When changing routing, bootstrapping, build output, or Capacitor integration, run at least one build in addition to targeted tests.

## Capacitor

- Treat Capacitor work as cross-surface work across web code, Capacitor config, and native shells.
- When changing routing, assets, environment loading, or plugin usage, verify whether `build` and `cap sync` are affected.
- Separate failures into web-layer, Capacitor-layer, and native-layer before proposing fixes.

## Working style

- Identify the owning project or intended future Nx project before editing.
- Reuse generators and existing patterns before inventing new local conventions.
- Prefer incremental, verifiable changes over large speculative rewrites.
- When a task matches a project skill in `.claude/skills`, use that skill instead of improvising a new workflow.
