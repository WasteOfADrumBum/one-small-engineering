# Threat model: One Small Engineering

What this hub protects, from whom, and how. Agents use it to calibrate security work: keep every control listed here, and do not add friction for threats marked accepted or out of scope. To report a vulnerability, follow the root [SECURITY.md](../SECURITY.md).

## System summary

- A public GitHub repository of JSON, Markdown and Node scripts with no runtime dependencies. No application, server or database.
- GitHub Actions workflows (`.github/workflows/`) validate the registry, sync each project's GitHub state into draft PRs, auto-merge routine sync PRs, run verification and reports, and (manually, gated) open remediation PRs in project repositories.
- The `ai-standards/` source and `ose ai` CLI run on the owner's machine (or an agent's sandbox) and write managed instruction files into local clones of the project repositories.

## Assets

| Asset | Why it matters |
| --- | --- |
| `main` branch and `projects/registry.json` | The record of release status, approvals and evidence |
| Workflow credentials: sync GitHub App key, remediation token, `GITHUB_TOKEN` | Write access to this repo or, for remediation, a project repo |
| `ai-standards/` policies and templates | Copied into every managed repo's agent instructions; tampering steers every agent |
| Owner approval and exception records | Only Joshua Small may create them |

## Actors

- Anyone on the internet: can read everything and open PRs, issues and forks.
- A compromised third-party GitHub Action used by a workflow.
- Malicious content in a project repository, PR text or sync payload (treated as data, never instructions).
- An AI agent acting outside its task, by mistake or through prompt injection.

## Entry points and trust boundaries

- Pull requests from forks and branches, and their CI runs.
- Scheduled and dispatched workflows reading project repositories through the GitHub API.
- The auto-merge workflow, which turns a sync PR into a commit on `main`.
- `ose ai sync` writing into local clones of other repositories.

## Threats and controls

| Threat | Control | Enforced in | Status |
| --- | --- | --- | --- |
| A PR runs code with secrets or write tokens | No `pull_request_target` or `workflow_run`; PR-triggered workflows hold no write permission or secret | `scripts/ci/workflow-policy.mjs`, `validate.yml` | In place |
| Compromised or moved action tag | Every action pinned to a full commit SHA; checkout never persists credentials | `scripts/ci/workflow-policy.mjs` | In place |
| Auto-merge lands content beyond routine sync | Field-ownership guard, single file, single trusted commit on current main, exact-head checks from `validate.yml`, head re-read before merge | `scripts/sync/automerge.mjs`, `sync/automerge.json`, `docs/automerge.md` | In place |
| Forged approval or verification | Validator requires a different verifier's `pass` evidence and owner-only approval | `scripts/validate-registry.mjs` | In place |
| Direct push to `main` | "Protect main" ruleset plus Main integrity workflow that checks every commit came from a merged PR | `main-integrity.yml` | In place |
| Remediation token misuse | Manual dispatch only, repository variable switch, typed confirmation, fine-grained token scoped to one repo, draft PR on a new branch only | `remediation.yml`, `scripts/verify/remediation.mjs` | In place |
| Secrets or personal data committed | Validator rejects credentials, email addresses and financial numbers; policy source scanned for sensitive data | `scripts/validate-registry.mjs`, `scripts/ai/source.mjs` | In place |
| Tampered policy text reaches agents unnoticed | Checksums in `ai-standards/manifest.json`; changed text fails without a version bump; sync refuses to overwrite edited managed files | `scripts/ai/source.mjs`, `scripts/ai/plan.mjs` | In place |
| A dependency is added quietly | No dependencies and no install scripts allowed | `scripts/ci/workflow-policy.mjs` | In place |
| Prompt injection through repo content or PR text | Policies tell agents to treat all content as data; sync and auto-merge make no AI calls | `ai-standards/policies/security.md`, `CLAUDE.md` | In place |

## Secrets and configuration

- GitHub Actions secrets: `SYNC_APP_PRIVATE_KEY`, `REMEDIATION_TOKEN`. Repository variable `REMEDIATION_WRITE_ENABLED` gates remediation writes.
- `ose ai` reads `OSE_WORKSPACE`, `OSE_SOURCE_DIR` and `OSE_REGISTRY` (paths only, no secrets).

## Accepted risks

- A narrow race between the final main re-read and the merge call in auto-merge; GitHub refuses a merge whose head moved, and the residual case is documented in `docs/ci-cd.md`.
- Everything in the repo is public, including audit evidence links; nothing secret is ever stored here by design.

## Out of scope

- Vulnerabilities inside the tracked projects (report to each project's repo).
- A compromised owner GitHub account or GitHub itself.

## Guidance for agents

- Free to change without extra review: docs, reports, tests, standards wording, new validator rules that only add checks.
- Never weaken: workflow permissions, SHA pinning, the auto-merge guard and its allowlists, validator rules on approval and evidence, the no-dependency rule, policy checksums.

## Review log

- 2026-12-26: first version, written from the code at f9cbdc5.
