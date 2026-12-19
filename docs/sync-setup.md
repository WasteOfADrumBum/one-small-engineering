# Registry sync setup (owner steps)

No new credentials are needed for public projects (all eight are public since AI Workforce was made public on 2026-11-10): the workflow's own `GITHUB_TOKEN` can read public repositories and write to this one. A private project is read with the sync App's read-only token (step 5); no personal access token is used. Nothing below is done by an AI tool. Day-to-day operation: [operations.md](operations.md).

Activation is staged with one repository variable, `SYNC_STAGE` (unset = A): **A** read-only, **B** draft PRs on manual runs, **C** the six-hour schedule with writes. Details and the checks for each stage: [operations.md](operations.md#activation-stages).

## 1. Allow Actions to open pull requests

Settings → Actions → General → Workflow permissions:

- Keep **Read repository contents and packages permissions** as the default (every workflow here declares its own permissions).
- Tick **Allow GitHub Actions to create and approve pull requests**. Sync only creates drafts; it never approves (refused in code).

## 2. Stage A: read-only run

Leave `SYNC_STAGE` unset. Actions → Registry sync → Run workflow. Only the read-only `collect` and `report` jobs run; neither holds a write permission, so nothing is written anywhere. Check the job summary: seven projects observed, `one-small-ai-workforce: needs-reader-token`, and the run marked `FAILED` for that one project until step 5 (a run with a project it cannot see never reports success).

Then Actions → Main integrity → Run workflow. It must finish green with "0 problem(s)"; a red run marked **check incomplete** means the token could not read the activity log (see the table below).

### What each job needs, and what has been verified

Phase 2 re-verified the read side on 2026-10-24 for all eight projects with `contents: read` only ([run 40136925489](https://github.com/WasteOfADrumBum/one-small-engineering/actions/runs/40136925489) at `6e1ce31`, the final code; earlier [run 40136403833](https://github.com/WasteOfADrumBum/one-small-engineering/actions/runs/40136403833); temporary probe since removed): all seven public repositories were collected, including the new tags, root `package.json` and head-comparison calls; the private one was reported `needs-reader-token`; the ModsPack pilot passed 7 of 7 checks. The repository identities were checked in the same run: the registry's names are right, and `one-small-modspack`, `one-small-portfolio` and `cortex-v2` do not exist (HTTP 404).

The read side was first verified on 2026-10-23 with the real `GITHUB_TOKEN` inside GitHub Actions (temporary read-only probe jobs on PR #3, since removed: [run 39956158523](https://github.com/WasteOfADrumBum/one-small-engineering/actions/runs/39956158523/job/120422394988) at `14abd29` with `contents: read`, and [run 39956339593](https://github.com/WasteOfADrumBum/one-small-engineering/actions/runs/39956339593/job/120423000544) at `63a3152` with the read scopes added). With `contents: read` alone the token read every TaskForge and ModsPack call collect makes, and the hub's commits, compare and activity log; the real `run.mjs collect` and a dry run succeeded for both projects. `GET /commits/{sha}/pulls`, the hub's PR and issue lists and Validate registry runs returned 403 with `contents: read` alone and 200 with `pull-requests: read`, `issues: read` and `actions: read` added; the real Main integrity window scan then passed (8 commits accepted, 0 problems). The token reported a limit of 5,000 requests per hour.

The write side was verified live at stage B on 2026-10-30: manual run [41058415273](https://github.com/WasteOfADrumBum/one-small-engineering/actions/runs/41058415273) created the `sync/*` branches, one draft PR per project (#12–#19), updated the status issue (#5) and dispatched Validate registry on each branch; after main moved, sync rebuilt the same PRs on the new main; a repeat run ([41062022635](https://github.com/WasteOfADrumBum/one-small-engineering/actions/runs/41062022635)) reported every project `unchanged`. Still not observed: a scheduled run with writes (stage C).

| Job | Token | Permissions | Reads or writes | Confirmed by |
| --- | --- | --- | --- | --- |
| Registry sync / collect | `GITHUB_TOKEN` | `contents: read` | Reads public project repos: repo, branch, contents (config file, `package.json`), pulls, PR files, Actions runs, releases, tags, compare | **Verified** in Actions for all seven public projects (see above). |
| Registry sync / report (stage A) | `GITHUB_TOKEN` | `contents: read` | Nothing: plans, guards and validates in the job, writes the job summary | Same code path **verified** in the probe run above. |
| Registry sync / write (stages B, C) | `GITHUB_TOKEN`, plus the sync App token when configured (step 3a) | `GITHUB_TOKEN`: `contents: write`, `pull-requests: write`, `issues: write`, `actions: write`; App: contents and pull requests write, this repository only | Hub only. App: `sync/*` branches and draft PRs. `GITHUB_TOKEN`: the status issue, closing redundant PRs, dispatches (and branches, PRs and the Validate registry dispatch when there is no App) | **Verified** live at stage B (manual runs, 2026-10-30): branches, draft PRs, status issue, Validate registry dispatch, no duplicate on rerun. Scheduled writes (stage C) not yet observed. |
| Main integrity | `GITHUB_TOKEN` | `contents: read`, `pull-requests: read` | Hub only: compare, commits, the PRs for a commit, repository activity log | **Verified** in Actions: `pull-requests: read` is required (403 without it). |
| Validate registry | `GITHUB_TOKEN` | `contents: read` | Hub checkout only | Already running on PRs. |

Limits of `GITHUB_TOKEN` that this design relies on or works around:

- It is scoped to this repository. It can read other repositories only where they are public, so a private project needs the reader credential in step 5.
- Requests count against the token's hourly limit (5,000 observed in this repository's runs). A sync run uses a few dozen per project.
- Pushes, PRs and issues it makes do not start other workflows normally (only `workflow_dispatch` does; a PR it opens gets a `pull_request` run held at **Approve and run**), which is why sync without the App (step 3a) dispatches Validate registry and why Main integrity also runs on a schedule.
- It cannot change files under `.github/workflows/` (no `workflows` permission is granted), and it has no admin rights, so it cannot change settings, secrets or protection.

Actions minutes: about 12 short runs a day (sync, integrity, validation), well inside the GitHub Free allowance for private repositories.

## 3. Stage B, then C: draft PRs, then the schedule

Settings → Secrets and variables → Actions → Variables → New repository variable: `SYNC_STAGE` = `B`. Manual runs with **Dry run** unticked then open or refresh one draft `sync/<project>` PR per changed project and update the **Registry sync status** issue; scheduled runs still do nothing. The first write run is a bootstrap: each public project gets one PR recording its visibility, tags, package metadata and config source. Run it a second time and confirm every project says `unchanged`.

When that holds, set `SYNC_STAGE` = `C` to let the six-hour schedule write too. Set it back to `A` (or delete it) at any time to stop all writes. If `SYNC_WRITE_ENABLED=true` was set in Phase 1, delete it: it means stage C.

<a id="sync-app"></a>

## 3a. Sync App: sync PRs merge without an "Approve and run" tap

Why (issue #240): a PR opened with `GITHUB_TOKEN` does start its `pull_request` "Validate registry" run, but GitHub holds it at **Approve and run**. The dispatched run's `ci-gate` is green, yet the **Protect main** ruleset still answers `Required status check "ci-gate" is expected` (seen on #238 and #239, 2026-11-16), so auto-merge stops and the stale PRs behind it (#234, #235) never get rebuilt. When a GitHub App pushes the branch and opens the PR, the `pull_request` run starts by itself and reports `ci-gate`; nothing about the ruleset changes. Until the App is set up, sync keeps working as before (GITHUB_TOKEN plus a dispatch) and those PRs still need the tap.

Owner steps (free; nothing here is done by an AI tool):

1. Create the App at [github.com/settings/apps/new](https://github.com/settings/apps/new): name **One Small Registry Sync** (its bot login becomes `one-small-registry-sync[bot]`, the name `sync/automerge.json` trusts), homepage `https://github.com/WasteOfADrumBum/one-small-engineering`, untick **Webhook → Active**. Repository permissions: **Contents: Read and write**, **Pull requests: Read and write** (Metadata read-only is added automatically); nothing else. **Only on this account**. Create.
2. On the App's page: copy the **Client ID**, then **Private keys → Generate a private key** (a `.pem` downloads).
3. **Install App** → your account → **Only select repositories** → `one-small-engineering` only.
4. In [this repository's Actions variables](https://github.com/WasteOfADrumBum/one-small-engineering/settings/variables/actions) add `SYNC_APP_CLIENT_ID` = the Client ID; in [Actions secrets](https://github.com/WasteOfADrumBum/one-small-engineering/settings/secrets/actions) add `SYNC_APP_PRIVATE_KEY` = the whole `.pem` file contents. Delete the downloaded `.pem` afterwards.
5. Actions → Registry sync → Run workflow with **Dry run** unticked. The write log says `pushing sync branches and PRs as the sync GitHub App`; open sync PRs whose run was waiting are pushed again as the App, their `pull_request` validation runs without a tap, and Auto-merge merges them.

If GitHub says the name is taken, pick another; then the second entry of `trustedAuthors` in [`sync/automerge.json`](../sync/automerge.json) must become `<app-slug>[bot]` in a reviewed PR, or auto-merge rejects the App's PRs as an untrusted author.

What the App token can do: it is minted per job by [`actions/create-github-app-token`](https://github.com/actions/create-github-app-token) (pinned to v3.3.0), limited to this repository and the two permissions above, masked in logs and revoked when the job ends. The writer sends it only the requests on its allowlist (`restrictWrites` in `scripts/sync/write.mjs`): blobs, a one-file tree, a one-parent commit, `sync/*` refs and draft PRs into `main`. It is never given to Validate registry or to any job a pull request can trigger. `main` stays protected by the unchanged **Protect main** ruleset (`ci-gate` required); merges are still made only by Auto-merge with the workflow token.

Two sync PRs back to back: when Auto-merge merges the first, the second is stale (its parent is no longer `main`). Auto-merge then dispatches Registry sync, which rebuilds it on the new `main` as the App; its `pull_request` run passes and Registry sync dispatches Auto-merge again. No `registry.json` conflict reaches a merge.

## 4. TaskForge integration (after your go-ahead)

1. `npm run onboard -- taskforge` writes `.github/one-small-engineering.json` and `.github/workflows/one-small-report.yml` to `out/onboard/taskforge/`.
2. A PR in TaskForge adds those two files. You approve and merge it.
3. A hub PR runs `npm run onboard -- taskforge --mode integrated`.

ModsPack stays in observe mode, with no files added, until you say its PR #3 testing is complete. Observe mode already tracks it fully: head, PRs, CI, tags, releases and `package.json` are read without anything in its repository.

<a id="private-projects"></a>
## 5. Private projects: the sync App's read-only token

The job token cannot read a private repository other than this one. Since 2026-12-19 the read jobs (Registry sync collect, Change watch, Engineering orchestrator observe, Project state) mint a **read-only** installation token of the sync App from step 3a (`permission-contents: read`, `permission-pull-requests: read`, scoped to exactly the registry projects whose `visibility` is not `public` as listed by `scripts/sync/private-repos.mjs`, main only, revoked when the job ends) and use it as the reader for private projects. No token is minted while every project is public, and no personal access token is needed. Every project is public today, so nothing more is needed now. If a project goes private:

1. [github.com/settings/installations](https://github.com/settings/installations) → **One Small Registry Sync** → Configure → **Repository access** → add that repository → Save.
2. Only if its CI results should be monitored: [the App's settings](https://github.com/settings/apps) → Permissions → Repository → **Actions: Read-only** and **Checks: Read-only**, then accept the new permissions on the installation page. (The token step asks only for contents and pull requests; the extra read permissions come with the installation.)
3. Set the project's `visibility` to `private` in the registry (a manual PR; the validator requires it to match what sync observes).
4. Run Registry sync by hand; the project should collect instead of reporting `needs-reader-token`.

If the token cannot be minted (App not configured, key rotated), the jobs continue with the job token: public projects are unaffected and a private one reports `needs-reader-token` / not readable, never empty.

History: from 2026-10-30 to 2026-12-19 a fine-grained personal access token in the secret `SYNC_READER_TOKEN` did this; AI Workforce's repository id was pinned with it (`1417207069`). No workflow reads that secret any more; delete it (Settings → Secrets and variables → Actions → `SYNC_READER_TOKEN` → Remove) and revoke the token at [github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens).

## Optional hardening

- GitHub Pro (paid) would let branch protection on `main` be enforced at the token level. Not required, and not assumed: without it the controls in [sync.md](sync.md#security-model-on-github-free) are code restrictions plus detection, not protection.
- If Main integrity ever fails, disable the Registry sync workflow first, then review the reported commit.
