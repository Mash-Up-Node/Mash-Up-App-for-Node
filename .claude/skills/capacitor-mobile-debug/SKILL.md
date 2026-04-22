---
name: capacitor-mobile-debug
description: Debug a Capacitor issue in this mobile-web repository. Use for app-shell-only bugs, plugin issues, sync problems, asset or env mismatches, or browser versus installed app differences. Do not use for ordinary browser-only UI work.
allowed-tools: Read, Edit, MultiEdit, Glob, Grep, Bash(pnpm *), Bash(nx *), Bash(npx cap *), Bash(git diff*)
---

# Capacitor Mobile Debug

## Use this when

- The issue appears only on iOS, Android, emulator, or installed app shells
- A Capacitor plugin or native bridge may be involved
- `build`, `sync`, asset paths, or environment loading may be incorrect
- Browser behavior differs from mobile app behavior

## Do not use this when

- The problem reproduces cleanly in the browser and stays in the web layer
- The task is ordinary UI implementation or repository restructuring

## Workflow

1. Check whether the problem reproduces in the browser build first.
2. Classify the failure layer:
   - web app layer
   - Capacitor config or bridge layer
   - native platform layer
3. Inspect app entry, routing mode, asset paths, environment loading, and plugin usage.
4. If a plugin is involved, identify the app call site, required config, and likely sync step.
5. Avoid speculative native fixes until the web layer and Capacitor config are understood.
6. Note which commands or platform steps are required to verify the fix.

## Output checklist

- Most likely failure layer
- Files or config involved
- Verification steps
- Remaining uncertainty
