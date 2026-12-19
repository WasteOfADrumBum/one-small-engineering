# Security policy

This repository is the One Small Engineering hub: a project registry, standards, audit evidence and the GitHub Actions workflows that sync, verify and auto-merge registry updates. It holds no application code and runs no service.

## Reporting a vulnerability

Please report privately through GitHub: [open a private security advisory](https://github.com/WasteOfADrumBum/one-small-engineering/security/advisories/new) (Security tab → **Report a vulnerability**). If that link says private reporting is not enabled, open a regular issue that says only that you have a security report and asks for a private channel. Do not put details, proof of concept or secrets in a public issue, pull request or discussion.

Include what you can: the file or workflow affected, the commit, how to reproduce it, and the impact you expect.

## Scope

In scope:

- The workflows in [`.github/workflows/`](.github/workflows/) and the scripts they run (`scripts/`), including registry sync, auto-merge, verification, the engineering orchestrator and remediation.
- Anything that could let someone change `main` without a merged, validated PR, widen a workflow's permissions, read or leak a repository secret or GitHub App token, or get untrusted code (a pull request, a project repository, a sync payload) executed with credentials.
- Credentials or personal data committed to the registry, reports or history.

Out of scope here (report to the project's own repository instead):

- Vulnerabilities in the projects the registry tracks (for example Cortex, TaskForge, OneSmallUI, the websites). Each has its own repository, linked from [README.md](README.md#projects-covered).
- Findings that need a compromised GitHub account, social engineering or physical access, and automated scanner output with no demonstrated impact.

## What to expect

- This is a one-person project with no security team. Reports are handled on a best-effort basis: an acknowledgement usually within about 7 days, then a fix or a decision as time allows.
- There is no bug bounty and no payment for reports.
- Please give a reasonable time to fix the issue before disclosing it publicly. Credit in the advisory is offered if you want it.

## Supported versions

Only `main` is supported. There are no released versions of the hub.
