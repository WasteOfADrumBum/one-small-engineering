# Product principles: One Small Engineering

The governance hub for every One Small project: the registry of release status, the shared standards, the audit evidence, and the AI engineering standards (`ose ai`) that every managed repository receives. Agents read this before changing behavior, scope or wording here.

## Purpose

- For Joshua Small, the only owner and release approver: one place to see, with evidence, how close each project is to done and what still blocks it.
- For the AI agents that build and verify the projects (Claude Code, Codex, Copilot, Gemini, ChatGPT): one set of rules, one definition of done, one evidence trail.

## Principles

Ranked: when two conflict, the higher one wins.

1. **Evidence over claims.** A gate is verified only by a separate verifier's `pass` evidence; builder reports and chat confirmations never verify anything (`README.md`, rule 4).
2. **The owner decides.** Approval, exceptions, scope and ownership are Joshua's alone. Automation may only touch the fields `sync/automerge.json` allows.
3. **Deterministic and boring.** Node built-ins only, no dependencies, no AI calls in sync or auto-merge. The same input gives the same output.
4. **Never reopen a finished release.** Optional work goes to `ROADMAP.md`; it cannot change a completed release's status.
5. **Small blast radius.** Every workflow has least-privilege permissions, pinned actions and no PR-triggered secrets (`scripts/ci/workflow-policy.mjs`).

## Scope

- In scope: `projects/registry.json` and its validator, standards (`standards/`), audits and reports, registry sync and auto-merge, verification and remediation workflows, the agent specs in `agents/`, and `ai-standards/` with the `ose ai` CLI.
- Out of scope: application code, dashboards, APIs or databases; each project's own docs and roadmap; storing secrets or personal data of any kind.

## Quality bar

- `npm run check` (registry validation plus the full test suite) passes, and `npm run security:policy` reports no problems.
- A change to `ai-standards/policies/` or templates carries a version bump (`npm run ai -- bump`), a changelog line and tests.
- Docs change in the same PR as the behavior they describe.

## Decisions already made

- No completion percentages are stored; reports compute them (`README.md`).
- The hub is the source of `ai-standards/` and never gets an `.ai/` install itself.
- Policy 1.1.0 (2026-12-26) added project context docs (`docs/PRODUCT.md`, `docs/DESIGN.md`, `docs/SECURITY.md`) and a verify skill to every managed repository as project-owned starters.
- Registry sync PRs merge only through the Auto-merge workflow; every other PR waits for the owner's explicit authorization.

## Open questions

- Should AI Hub, Relationship Timeline and Celebrity Atlas join the `ose ai` registry? They have the context docs, but are not managed today (AI Hub is disabled in `ai-standards/registry.json`).
