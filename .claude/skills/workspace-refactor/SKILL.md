---
name: workspace-refactor
description: Refactor repository structure, Nx project boundaries, shared configuration, path aliases, or build and test ownership. Use for moves, splits, merges, project generation, and graph-sensitive changes. Do not use for ordinary feature implementation.
allowed-tools: Read, Edit, MultiEdit, Glob, Grep, Bash(pnpm *), Bash(nx *), Bash(git diff*)
---

# Workspace Refactor

## Use this when

- Bootstrapping or reshaping the Nx workspace
- Moving code between apps and libraries
- Updating shared TypeScript, Vite, Vitest, Playwright, or Capacitor config
- Changing path aliases, public entrypoints, or project ownership

## Do not use this when

- The task is a normal feature edit inside an existing boundary
- The main problem is a mobile-only runtime issue
- The task is mainly about a single broken test

## Workflow

1. Identify the affected current files and the intended future Nx projects.
2. Inspect imports, public entrypoints, path aliases, and any config consumers before editing.
3. Prefer preserving public APIs unless the user explicitly requests a breaking change.
4. When moving code, update imports, aliases, and ownership together.
5. When changing shared config, describe the likely blast radius before broad edits.
6. Prefer generators over hand-written boilerplate when the workspace supports them.
7. Validate with project-scoped or affected commands first, then broaden only if needed.
8. Call out migration risk whenever the change affects build output, routing, or Capacitor integration.

## Output checklist

- Projects or folders affected
- Shared config touched
- Migration risk
- Validation run
