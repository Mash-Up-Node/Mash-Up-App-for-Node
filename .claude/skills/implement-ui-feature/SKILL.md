---
name: implement-ui-feature
description: Implement or update a SolidJS UI feature in this repository. Use for page, component, route, form, and mobile-web interaction work that also touches TypeScript, Vite, or vanilla-extract. Do not use for workspace-wide refactors or Capacitor-only debugging.
allowed-tools: Read, Edit, MultiEdit, Glob, Grep, Bash(pnpm *), Bash(nx *), Bash(git diff*)
---

# Implement UI Feature

## Use this when

- Adding or updating a page, route, component, form, or user interaction
- Wiring mock or real API data into a UI flow
- Editing colocated vanilla-extract styles
- Updating Vitest or Playwright coverage because UI behavior changed

## Do not use this when

- The main task is restructuring workspace boundaries or shared config
- The problem is primarily a failing test with unclear root cause
- The issue appears only in installed mobile shells or Capacitor plugins

## Workflow

1. Identify the owning project, route, and nearest public entrypoint.
2. Read adjacent components, styles, and tests before editing.
3. Follow local SolidJS patterns instead of introducing a new component architecture.
4. Keep state minimal and explicit. Derive display data close to the component that uses it.
5. Colocate styles in `*.css.ts` once vanilla-extract is available.
6. Reuse tokens and shared recipes before adding new visual values.
7. Keep API-shaped data separate from UI-shaped view models when the screen is backed by server data.
8. Update or add Vitest coverage for logic and component behavior that changed.
9. Update Playwright only when the user flow, navigation, or page-level behavior changed.
10. Run the narrowest relevant validation first.

## Output checklist

- Files changed
- Owning project
- Validation run
- Assumptions or follow-up work
