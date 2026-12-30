---
name: verify
description: How to prove a change to the One Small Engineering hub works before calling it done: registry validation, the full test suite, workflow security policy, and ose ai dry runs. Use after any change to the registry, scripts, workflows, standards or ai-standards, and before opening or merging a pull request.
---

# Verify a change to One Small Engineering

Run the steps that apply. Report each as passed, failed or not run (with the reason), quoting the command and its summary line. Never skip, weaken or delete a check or test to get green.

1. **Install:** none. The hub uses Node 20+ built-ins only; there is no `npm ci`.
2. **Registry and tests:** `npm run check` (runs `npm run validate` then `npm test`, about 600 tests). Add a test in the matching `scripts/**/*.test.mjs` for changed behavior.
3. **Workflow and package policy:** `npm run security:policy` (pinned actions, explicit permissions, no PR-triggered secrets, no dependencies). Required for any change under `.github/workflows/` or `scripts/`.
4. **AI standards:** after editing `ai-standards/policies/` or `templates/`, run `npm run ai -- bump --level <patch|minor|major>`, add a `ai-standards/CHANGELOG.md` line, then `node scripts/ose.mjs ai sync --all --dry-run --workspace <folder with the clones>` and confirm `0 conflict, 0 error`.
5. **UI and accessibility:** not applicable (no UI). For docs, check headings are in order and links resolve.
6. **Live state:** no deployment. After merge, watch the `Validate registry` and `Main integrity` runs on `main` in the Actions tab, and for sync changes the next `Registry sync` and `Auto-merge` runs.
