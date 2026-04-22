---
name: test-triage
description: Diagnose and fix failing Vitest, Playwright, build, or config-sensitive checks in this repository. Use when tests are broken, flaky, or unclear, and the smallest credible fix needs to be found before making broader changes.
allowed-tools: Read, Edit, MultiEdit, Glob, Grep, Bash(pnpm *), Bash(nx *), Bash(git diff*)
---

# Test Triage

## Use this when

- Vitest or Playwright is failing
- A build failure may be caused by config or recent refactor work
- The correct fix is unclear and the failure needs classification first

## Do not use this when

- You already know the exact feature change to implement
- The task is primarily a Capacitor runtime or device-only issue

## Workflow

1. Reproduce the narrowest failing target first.
2. Classify the failure before editing:
   - stale expectation
   - async or timing issue
   - environment or config issue
   - selector or route drift
   - real product regression
3. Inspect the production code path before weakening a test.
4. Prefer fixing product bugs over loosening assertions.
5. If the test is wrong, update it minimally and explain why.
6. Re-run the narrow failing target, then one adjacent confidence check if needed.

## Output checklist

- Root cause
- Whether production code or tests changed
- Commands run
- Residual risk
