## Summary

<!-- What changed, in one or two sentences. -->

## Reason for change

<!-- Why now: new evidence, a release step, a standards change, a correction. -->

## Files / areas affected

- [ ] `projects/registry.json`
- [ ] `projects/registry.schema.json` (bump `schemaVersion` if the structure changes)
- [ ] `standards/`
- [ ] `audits/`
- [ ] `scripts/` or CI
- [ ] Other:

## Projects affected

<!-- Project IDs, e.g. one-small-mods-pack, taskforge. "None" for repository-only changes. -->

## Registry entries modified

<!-- For each project: field -> old value -> new value (releaseStatus, gates, blockers, approval, modsPack...). -->

| Project | Field | From | To |
| --- | --- | --- | --- |
|  |  |  |  |

## Verification evidence

<!-- Link every PR, commit, workflow run, artifact, deployment or committed test record behind the change. Chat summaries are not evidence. -->

> **Rule:** any change that sets a gate to `verified`, sets `releaseStatus` to `ready_for_review`, `verified` or `released`, resolves a blocker, or records approval **must link the evidence for it** here and in the registry's `evidence` records. PRs without it are not merged.

## Automated tests performed

- [ ] `npm run check` passes locally (paste the summary line)
- [ ] CI `Validate registry` is green

```text

```

## Security and privacy considerations

- [ ] No credentials, tokens, `.env` values, personal contact details or financial data added
- [ ] Links point to public or owner-accessible sources only
- Notes:

## Builder and independent reviewer

- Builder (person or AI tool):
- Independent verifier (must differ from the builder):

## Provenance

<!-- One line per agent action: "- <agent id> | <role> | <why> | <checked>". Roles: made, reviewed, approved, merged, reverted. Reviewers and mergers add their line in a review or comment. Rules: ai-standards/policies/provenance.md -->

-

## Human approval requirement

- [ ] This PR records or depends on **Joshua Small's** approval, linked as evidence. AI assistants never record approval on their own.
- [ ] Not applicable: no approval or release-status change.

## Unresolved findings

<!-- Anything still open, unknown or not verified. Write "None" only if that is true. -->
