<!-- generated from .engineering/state.json (revision 2) -->

# Handoff: one-small-engineering

Read this, then **verify against GitHub** (branch head, open PRs, CI) before continuing. Nothing below is independently verified.

- Checkpoint: revision 2, `provenance-2026-12-28`, 2026-12-28T17:36:36Z by Claude Code (Claude Duet) (claude-opus-5-5)
- Written by: a local edit that the agent then pushed; confirm the branch head matches
- Uncommitted work outside this checkpoint: **none**

## Continue with

Read docs/agent-continuity.md and ai-standards/CHANGELOG.md. Policy changes go through ose ai bump, then ose ai sync --all from a workspace that holds the project clones. Do not merge #297, #406 or #409 from an agent session.

## Unfinished

- Owner: PR #297 records Cortex 2.0 sign-off; the approve-and-Undo check is still open (Joshua Small)
- Owner: PR #406 regenerates release readiness reports; released projects read 0% because of the 30-day staleness rule, so it waits on his decision
- Owner: PR #409 lets automerge take the weekly reports PR; needs his review
- Issue #5 (registry sync status) stays open as the sync dashboard

## Blockers

- Changes to standards/agent-continuity.md need Joshua Small's approval (contract versioning rule)

## Decisions

- [human] Claude (Claude Duet) owns the Engineering Hub and ModsPack day to day (Joshua Small, Claude Duet main chat 2026-11-10, recorded in his AI Operating Plan doc)
- [agent] The cross-tool handoff is the generated .engineering/HANDOFF.md, not a second hand-written docs/HANDOFF.md, so there is one source of truth

## Constraints

- Free tiers only; no spending
- No Codex review or Codex work until Joshua Small lifts the Nov 16 hold
- Agents merge green, revertible dev PRs; repo settings, visibility, publishing and releases stay with Joshua Small

## Unresolved decisions

_none recorded_
