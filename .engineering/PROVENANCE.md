# Provenance ledger: One Small Engineering

Who made each merged change, and why. Append-only: the agent that makes a pull request adds one line in the same PR, and nobody edits or removes earlier lines. On a merge conflict, keep every line from both sides, in date order. Reviews, approvals and merges are recorded in each PR's Provenance section.

Rules: `.ai/shared/provenance.md` (One Small AI Engineering Standards). Agent ids: `claude-duet`, `claude-code`, `chatgpt-codex`, `chatgpt`, `grok-bulma`, `copilot`, `gemini`, `joshua`.

One line per pull request, oldest first: `- <date, UTC> | <#PR or branch> | <agent>: <role> | <why>`.

- 2026-12-28 | #565 | claude-duet: made | ai-standards 1.3.0: provenance policy with per-agent instructions, ledger, PR template and advisory check
- 2026-12-30 | #600 | claude-duet: made | daily PR watch issue for stale or red work across the repos
