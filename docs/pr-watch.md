# Stale and red work: prevention

Goal: no pull request sits open for days, no red check is left unfixed, and security updates land on their own.
Everything here is free on GitHub.

## Rule

Merge a green, mergeable, revertible PR. Fix a red check, on main or on a PR, until it is mergeable, then merge it.
Do not leave either for review. (Joshua Small, 2026-12-30.)

## PR watch (this hub)

[`.github/workflows/pr-watch.yml`](../.github/workflows/pr-watch.yml) runs daily at 12:23 UTC and on demand. It reads,
across every registry project, this hub and the extras in [`sync/pr-watch.json`](../sync/pr-watch.json):

- open pull requests older than `staleDays` (3),
- open pull requests whose head has a failing check,
- workflows whose latest finished run on the default branch failed (pull request runs are ignored).

It keeps one issue in this hub, titled "Stale or red work across the One Small repositories": opened when something is
found, refreshed each run, closed when everything is clear. It is read-only toward every project; its only write is
that issue, enforced by `restrictPrWatchWrites` in [`scripts/sync/pr-watch.mjs`](../scripts/sync/pr-watch.mjs) and
listed in the workflow policy's reviewed write modules. Private extras are read with the sync App's read-only token
(same pattern as Change watch); a private repository the App is not installed on is listed as not readable.
reflections-manga is watched for pull requests only, because Actions do not run on this account.

## In each project repository

- **Dependabot auto-merge** (`.github/workflows/dependabot-automerge.yml`): on a Dependabot PR that is not a major
  version bump, turns on GitHub's auto-merge (squash). GitHub merges only after the required `CI gate` (or the
  repository's required check) passes on an up-to-date branch, so a broken update never merges. Majors stay for a
  person or an agent to check. It needs the repository setting **Allow auto-merge** (owner step below); until then the
  step logs a notice and does nothing.
- **CodeQL** (`.github/workflows/codeql.yml`) on public repositories: JavaScript/TypeScript and workflow analysis on
  pushes, pull requests and weekly. Results are under Security > Code scanning. CodeQL on a private repository needs
  GitHub Advanced Security, which is paid, so private repositories rely on CI, `npm audit` and Dependabot instead.

## Owner settings (one time, per repository)

The agent proxy cannot change repository settings, so these are Joshua Small's. In each repository's
**Settings > General**: tick **Allow auto-merge** and **Automatically delete head branches**. In **Settings > Advanced
Security** (or Code security): turn on **Dependabot alerts**, **Dependabot security updates**, **Secret scanning** and
**Push protection** (free on public repositories; on private ones only Dependabot is free). Branch protection and
required checks stay as they are.

## Recheck

If the PR watch issue lists a repository as not readable, check the sync App installation
([sync-setup.md](sync-setup.md#private-projects)).
