<!-- generated from .engineering/state.json (revision 4) -->

# Handoff: one-small-engineering

Read this, then **verify against GitHub** (branch head, open PRs, CI) before continuing. Nothing below is independently verified.

- Checkpoint: revision 4, `pr-watch-2026-12-30b`, 2026-12-30T18:11:21Z by Claude Code (Claude Duet)
- Written by: a local edit that the agent then pushed; confirm the branch head matches
- Uncommitted work outside this checkpoint: **none**

## Continue with

Read docs/agent-continuity.md and ai-standards/CHANGELOG.md. Policy changes go through ose ai bump, then ose ai sync --all from a workspace that holds the project clones. Joshua Small's Dec 30 rule: merge green PRs, fix red ones until mergeable.

## Unfinished

- Cortex 2.0: the approve-and-Undo check and its audit-log line are still open (need a real morning briefing in Drive)
- Reports: under the 30-day evidence window, shipped releases read 0% until fresh evidence lands (Joshua Small's call whether to keep that window)
- Owner settings for docs/pr-watch.md: Allow auto-merge, delete head branches, Dependabot security updates, secret scanning per repo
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
