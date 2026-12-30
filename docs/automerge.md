# Registry auto-merge

Routine registry sync PRs, and the weekly reports refresh PR, merge without the owner. Everything else still needs a human.

**Workflow:** `.github/workflows/automerge.yml` · **Script:** `scripts/sync/automerge.mjs` · **Policy:** `sync/automerge.json`

## What triggers it

- The sync write job dispatches it right after opening or updating PRs; it then waits (up to ten minutes) for each PR's validation (the `pull_request` run when the sync App opened the PR, [sync-setup.md](sync-setup.md#sync-app)). (A `workflow_run` trigger on `Validate registry` was removed on 2026-11-05: GitHub never fired it for runs that a `GITHUB_TOKEN` dispatch started, and zizmor flags it as a dangerous trigger.)
- A fallback schedule every three hours (`41 */3 * * *`), so a missed event is picked up.
- Manual run (dry run by default).

## What it merges

A PR merges only if all of these hold, judged from API data (no PR code is checked out or run with the merge token):

1. Branch `sync/<project-id>`, base `main`, head in this repository, author is a trusted sync bot (`trustedAuthors`: `github-actions[bot]`, or the sync App `one-small-registry-sync[bot]`), no `hold` label, no requested changes.
2. Exactly one commit, authored by `One Small Engineering Sync`, whose parent is the **current** main.
3. Exactly one changed file, `projects/registry.json`.
4. `guardRegistryChange` (the field-ownership guard, same code the writer used) passes against main, and the full schema/rule validator passes on the new registry.
5. The `validate` and `ci-gate` checks completed successfully for that exact head, created by GitHub Actions (app 15368) inside a check suite of a `.github/workflows/validate.yml` run for that head, newest attempt by check-run id; a same-named check from any other app or workflow cannot satisfy them (`requiredCheckSource` in the policy). No other check on the head failed or is pending.
6. Main is re-read just before the merge call and must still be the commit the head was built on, so the squash result is the validated tree ([ci-cd.md](ci-cd.md#merge-race) for the residual race).
7. The PR head is re-read just before merging, and the merge call carries the head SHA, so a push in between fails the merge instead of merging new content.

Merge method is squash. The result and merge commit are recorded as a PR comment and in the job summary.

<a id="reports-refresh"></a>
## Weekly reports refresh PRs

`reportsRefresh` in the policy lets the same script merge the PR that [Refresh reports](release-readiness.md#weekly-refresh) opens on branch `reports/refresh`. Rules 1, 2, 5, 6 and 7 above apply unchanged, with the branch `reports/refresh` and the commit author `One Small Reports Refresh`. Rules 3 and 4 are replaced by: at least one changed file, every file added, modified or removed (no renames) and matching `allowedPaths` (generated `reports/**/*.md|json`, `engineering/state.json`, `verification/evidence/*.json`, `verification/runs/*.json`), up to `maxFiles` (300). The policy loader refuses a pattern that is unanchored or would match the registry, the schema, `sync/` policies, `verification/policy.json`, the Definition of Done, a workflow, auto-merge's own code or `package.json`, so the registry is always main's registry and needs no re-validation.

A stale refresh PR (main moved) waits. When this run merged something, or on the scheduled healing run, auto-merge dispatches `reports-refresh.yml` (ref `main`, no inputs: the only new write it may send), which rebuilds the PR on the new main. Set `reportsRefresh.enabled` to `false` (a reviewed PR) or label the PR `hold` to leave it to a person.

## What can never merge this way

The guard allows automation to change only `repositorySnapshot`, `openPullRequests`, its own `origin: sync` evidence, `release.currentVersion` (forward only, with release evidence), `sync.lastSynced*`/`configSource` and `lastUpdatedAt`. Approval, verification records, builder/verifier assignment, ownership, tier, release scope or blockers, security exceptions, gates, other projects, any other file, and any workflow or source code are rejected. The script's write allowlist also refuses everything except: mark-ready, merge, comment, and dispatching Registry sync.

## Recovery

| Situation | Behaviour |
| --- | --- |
| CI failed | Rejected with the reason; sync's next run supersedes the PR |
| Check pending or missing | Waits; next event or schedule re-evaluates |
| Main moved (another PR merged) | Waits as stale; after a merge it dispatches Registry sync once per run to rebuild the remaining PRs from the new main, including PRs judged before the merge or in a later polling pass of the same run |
| Head pushed mid-merge / conflict | Merge refused by GitHub; recorded as waiting |
| Closed or duplicate PR | Ignored; sync keeps one PR per project |
| API outage / rate limit | Client retries with backoff; a PR that still fails is an `error` row and the run exits red; next trigger retries |
| Concurrent runs | One at a time (`concurrency: automerge`) |

## Pausing

Set the repository variable `AUTOMERGE_PAUSED=true`, label one PR `hold`, set `"enabled": false` in `sync/automerge.json` (needs a PR), or disable the workflow. Paused runs still report what they would have done.
