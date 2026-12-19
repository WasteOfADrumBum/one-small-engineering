# One Small Engineering Hub: roadmap

Future, optional work for the hub itself. **Nothing here is a release blocker** and nothing here reopens the delivered hub (Phases 0–6, operational acceptance 2026-10-31). Defects in delivered behaviour are maintenance fixes, not roadmap items. Current-release requirements and owner acceptance live in [docs/acceptance/closeout-2026-11-02.md](docs/acceptance/closeout-2026-11-02.md); project status lives only in [projects/registry.json](projects/registry.json).

Each project keeps its own `ROADMAP.md` in its repository, linked from its README and its `.engineering/` checkpoint:
[joshsmall-site](https://github.com/WasteOfADrumBum/joshsmall-site/blob/main/ROADMAP.md),
[one-small-photography](https://github.com/WasteOfADrumBum/one-small-photography/blob/main/ROADMAP.md),
[one-small-studio](https://github.com/WasteOfADrumBum/one-small-studio/blob/main/ROADMAP.md),
[one-small-ui](https://github.com/WasteOfADrumBum/one-small-ui/blob/main/ROADMAP.md),
[one-small-mods-pack](https://github.com/WasteOfADrumBum/one-small-mods-pack/blob/main/ROADMAP.md) (added by its PR #8).
The owner resumed ModsPack 2.0.0 release closure on 2026-11-04; hub roadmap items for ModsPack stay on hold until the owner lifts that hold.

## How to use this file

- An item moves into a release only when the owner adds it to an approved scope. Until then it stays here.
- Priority: **P1** worth doing next, **P2** useful, **P3** nice to have.
- An item that needs a new credential, a paid service or write access names that in Dependencies; it is never activated by an agent.

## Enhancements

### E1. Instant change events through a GitHub App (P2)

- **Purpose:** cut sync latency from up to an hour (hourly change watch) to minutes without giving project repositories write access to the hub.
- **Scope:** a GitHub App installed on the eight repositories, a receiver that only triggers `Registry sync` (`workflow_dispatch`), and docs. Reuses `scripts/sync/events.mjs` validation. Excludes the rejected `HUB_DISPATCH_TOKEN` design.
- **Acceptance criteria:** a real push or PR event reaches the hub within 5 minutes; an unknown repository, a forged signature and a duplicate delivery are rejected (tests plus one live negative); the six-hour schedule still reconciles a missed event; no project repository holds a hub-write credential.
- **Dependencies:** owner decision on hosting the receiver (must be free tier); App creation is owner-only.

### E2. Isolated Codex CLI handoff repeat (P3)

- **Purpose:** close the qualification on the 2026-10-31 Claude-to-Codex handoff (it ran through the ChatGPT connector, not the isolated CLI).
- **Scope:** repeat `docs/handoff-acceptance/codex-task.md` with the Codex CLI and a write token scoped to the throwaway branch; then delete `handoff-test/claude-to-codex`.
- **Acceptance criteria:** the six criteria in the handoff kit pass from the CLI; transcript reviewed; branch deleted.
- **Dependencies:** owner runs Codex CLI with a scoped token.

### E3. Committed evidence ledgers refreshed from workflow artifacts (P2): workflow added 2026-12-19

- **Done:** `reports-refresh.yml` opens a weekly PR (branch `reports/refresh`) with the ledgers from the newest scheduled orchestrator artifact and every report regenerated on main, limited to `REFRESH_PATHS` ([docs](docs/release-readiness.md#weekly-refresh)). **Open:** auto-merge for that branch, in a separate PR that needs the owner's review.

- **Purpose:** `verification/evidence/*.json`, `verification/runs/latest.json` and `engineering/state.json` on main are snapshots from 2026-10-28 (the last one recorded a local run whose token was rejected). Scheduled runs are current but keep their results in 30-day artifacts and job summaries.
- **Scope:** a scheduled, read-only job that opens a single PR refreshing the ledgers and reports from the latest orchestrator artifact, eligible for the existing auto-merge only if the field-ownership and path rules are extended in a reviewed PR.
- **Acceptance criteria:** ledgers on main are never more than 7 days behind the latest scheduled run; no governance field can change through that PR (negative tests); `npm run check` green.
- **Dependencies:** owner approval of the auto-merge path extension.

### E4. Action runtime and pin refresh (P2): done 2026-11-12

- **Done:** PR #108 moved checkout, setup-node, cache and the artifact actions to current majors (SHA-pinned, permissions unchanged); a read-only `engineering.yml` observe run passed on the new versions.

- **Purpose:** keep pinned actions on supported Node runtimes.
- **Scope:** bump SHA-pinned `actions/checkout`, `setup-node`, `upload-artifact` in all hub workflows; keep `permissions: {}` defaults.
- **Acceptance criteria:** every workflow green on its next run; `repo-files.test.mjs` passes; no permission widened.
- **Dependencies:** none.

### E5. Prune merged `sync/*` branches (P3)

- **Purpose:** branch hygiene.
- **Scope:** delete `sync/<project>` branches whose PR merged and whose head equals the merge; sync recreates them when needed.
- **Acceptance criteria:** no open PR loses its branch; next sync run COMPLETE.
- **Dependencies:** none (contents write already granted to the sync job; deletion stays a manual or reviewed step).

### E6. Zero-job `pull_request` runs on superseded sync heads (P3): closed as platform behaviour 2026-11-12

- **Outcome:** the cause is confirmed in [docs/ci-cd.md](docs/ci-cd.md#zero-job-runs): GitHub records a `pull_request` run for a PR opened with `GITHUB_TOKEN` but never starts it. A concurrency group or path filter can't remove a run GitHub never starts; it goes away only if sync PRs are opened by another identity, which is E1.

- **Purpose:** `Validate registry` and `Verify projects` show a few `failure` runs with zero jobs on `sync/*` heads that were rebuilt before the run started (for example run 41340635517 on 5b27304; the PR head still had a green `validate` check and merged). They are noise but read as failures.
- **Scope:** confirm the cause and add a `concurrency` group or path filter so a superseded head cancels instead of failing.
- **Acceptance criteria:** no zero-job failures over seven days of scheduled syncs; required checks unchanged.
- **Dependencies:** none.

### E7. Authorized remediation writes (P3, owner-gated)

- **Purpose:** let the hub open draft fix PRs for confirmed defects ([docs/verification.md](docs/verification.md#remediation)).
- **Scope:** owner creates `REMEDIATION_TOKEN` (fine-grained, one repository, Contents and Pull requests write), sets `REMEDIATION_WRITE_ENABLED=true`, and runs `remediation.yml` by hand for one reviewed plan.
- **Acceptance criteria:** one draft PR on `verify/remediation/*`, nothing merged, token revoked or kept per owner decision.
- **Dependencies:** explicit owner authorization. Remediation writes stay **off** until then; no agent creates the token or sets the variable.

### E8. Release provenance for libraries (P3)

- **Purpose:** supply-chain signal for `@onesmall/ui` (and ModsPack when the hold lifts).
- **Scope:** npm trusted publishing from a release workflow with `id-token: write` only in that job.
- **Acceptance criteria:** `npm view <pkg> --json` shows provenance for the next release; workflow permissions reviewed.
- **Dependencies:** owner configures trusted publishing on npmjs.com.

### E9. Checkpoint contract check in project CI (P2): done 2026-11-12

- **Done:** a `Checkpoint contract` workflow in all six project repositories (Photo #45, Portfolio #45, UI #48, Studio #33, Cortex #43, ModsPack #14) validates `.engineering/state.json` with this repository's validator at a pinned commit, without a hub credential. Four checkpoints that failed the schema were repaired in the same PRs, recording the same facts.
- **Extended 2026-12-19:** the same command now warns (does not fail) when a checkpoint is older than 21 days or its `activePr` is merged or closed ([docs](docs/agent-continuity.md#freshness)). Each project picks it up when its `HUB_REF` moves to a hub commit that contains it.

- **Purpose:** catch an invalid `.engineering/state.json` in the project PR that introduces it. On 2026-11-02, three hand-written checkpoints reached `main` and showed as `invalid` in the hub aggregate (closeout finding R18).
- **Scope:** a small step in each project's CI that runs the hub's `scripts/state/cli.mjs validate` (or a vendored copy of the schema) against `.engineering/state.json`, and fails on an error.
- **Acceptance criteria:** a PR with an invalid checkpoint fails CI in that project; a valid one passes; no hub credential in project repositories.
- **Dependencies:** a small PR per project repository; the owner merges.

### E10. AI standards check in project CI (P3)

- **Purpose:** catch an edited `.ai/shared/` file or a broken managed block in the project PR that introduces it, instead of on the owner's next `ose ai validate --all`.
- **Scope:** a step in each managed repository's existing CI that runs this hub's `scripts/ose.mjs ai validate --target .` at a pinned commit (same pattern as E9), with no hub credential.
- **Acceptance criteria:** a PR that edits a managed file fails with the file named; an untouched install passes; no new dependency or credential.
- **Dependencies:** GitHub Actions minutes on the project repositories; a small PR per repository; the owner merges.

### E11. ModsPack front end for `ose ai` (P3, deferred)

- **Purpose:** let `modspack` users trigger the hub's policy sync. Deferred on 2026-11-20 because ModsPack is a public npm package with its own installer; coupling it to this personal hub adds a dependency and no capability ([docs/ai-standards.md](docs/ai-standards.md#modspack-integration-deferred)).
- **Revisit when:** ModsPack gains a plugin mechanism for third-party installers.
