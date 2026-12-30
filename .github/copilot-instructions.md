# Instructions for Claude Code and GitHub Copilot

This repository is the One Small Engineering hub: the registry, standards and audit evidence for all One Small projects. Read `README.md` first.

- Status lives in `projects/registry.json` on `main`. Change it only through a PR with evidence; run `npm run check` before opening one.
- Never merge a PR unless Joshua Small has explicitly authorized merging for that task; a standing authorization covers only the work it names. Routine registry sync PRs are merged only by the Auto-merge workflow under [`sync/automerge.json`](../sync/automerge.json) ([docs/automerge.md](../docs/automerge.md)).
- Never record approval, and never mark a gate verified without a separate verifier's own `pass` evidence. Joshua Small is the only approver. An owner's chat confirmation is recorded as owner-reported evidence, never as a verification.
- Future, optional work goes in [ROADMAP.md](../ROADMAP.md) (and each project's own `ROADMAP.md`); it never reopens a completed release.
- Automated sync (`scripts/sync/`) is deterministic and makes no AI calls. Do not add AI calls to it.
- To assess a project: follow `agents/project-assessor.md` (assessor-spec: 1).
- To onboard a project: follow `agents/onboard-project.md` (onboard-spec: 1).
- Continuing or handing off work on any governed project: follow `standards/agent-continuity.md` (continuity contract v1) and `docs/agent-continuity.md`.
- Sign your work: commit trailers, the PR's `## Provenance` section and a line in `.engineering/PROVENANCE.md` (`ai-standards/policies/provenance.md`, with a section for each agent).
- Shared AI engineering standards: this repository is their source (`ai-standards/`, [docs/ai-standards.md](../docs/ai-standards.md)). Agents working here follow `ai-standards/policies/` directly; the hub never gets an `.ai/` install. Change a policy only through a PR that runs `npm run ai -- bump`, then roll it out with `ose ai sync --all`.

<!-- one-small-engineering:continuity v1 -->

## Engineering Hub continuity (v1)

This project is governed by https://github.com/WasteOfADrumBum/one-small-engineering. The full contract is `standards/agent-continuity.md` there. In short:

- **Start:** read this file, `.engineering/HANDOFF.md` and `.engineering/state.json`. Then check GitHub (branch head, open PRs, CI) against the recorded commit. If they disagree, trust GitHub and say so. Look for another agent's active task before starting your own.
- **During:** keep tasks small, run the relevant tests, and checkpoint after each finished task or decision. Do not put secrets in `.engineering/`.
- **Hand off or finish:** write a checkpoint (`node <hub>/scripts/state/cli.mjs checkpoint ...`, or edit `state.json` by the schema, bump `revision`, and regenerate the two views). Record what is done, what remains, branch and SHA, tests run and failed, blockers, decisions, the exact next step, and whether uncommitted work exists outside the checkpoint.
- **Never:** record a human verification, approval or release decision; claim tests you did not run; treat a previous agent's notes as verified. Release approval belongs to Joshua Small.

<!-- /one-small-engineering:continuity -->
