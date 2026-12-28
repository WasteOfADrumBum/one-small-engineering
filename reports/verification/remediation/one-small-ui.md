# OneSmallUI: issue reports

As of 2026-12-28T06:53:55Z, commit 9a13c9e22d094a95364262a1ae89f666febac892. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-one-small-ui-accessibility-9a13c9e-d0e1f169

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ui --collector accessibility
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: automated accessibility run (execution is disabled for this run); manual review (Keyboard and screen reader review of the docs app and components.)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The accessibility collector reports pass at the new commit, and the verifier records it for wcag-22-aa.

### Verification required

- wcag-22-aa: manual review by the verifier


## build and test: project code was not executed

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): automated-checks, critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows
- Evidence: ev-one-small-ui-build-test-9a13c9e-e64ef3e3

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ui --collector build-test
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

execution is disabled for this run (pass --execute in an isolated job to run project commands)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The build-test collector reports pass at the new commit, and the verifier records it for automated-checks, critical-workflows.

### Verification required

- automated-checks: re-executed by the verifier
- critical-workflows: manual review by the verifier


## dependency audit: critical 2, high 4, moderate 1, low 0, info 0

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): security-privacy-review, supply-chain-review
- Severity: high; kind: defect; release impact: blocks verification of security-privacy-review, supply-chain-review
- Evidence: ev-one-small-ui-dependency-audit-9a13c9e-ee6e1c47

### Reproduction

```text
npm audit --json --package-lock-only (at 9a13c9e)
```

### Root cause

npm audit: critical 2, high 4, moderate 1, low 0, info 0 across 453 packages

### Failure reason

critical or high advisories: cross-spawn, jsdom, minimatch, parse5, vite, ws

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The dependency-audit collector reports pass at the new commit, and the verifier records it for security-privacy-review, supply-chain-review.

### Verification required

- security-privacy-review: manual review by the verifier
- supply-chain-review: manual review by the verifier


## deployment health: 2 of 3 check(s) passed; 1 not run or inconclusive

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of production-deployment
- Evidence: ev-one-small-ui-deployment-health-9a13c9e-c761360c

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ui --collector deployment-health
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: deployed revision matches the commit (the deployed revision is not exposed to an anonymous check; the verifier confirms it in the hosting dashboard)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The deployment-health collector reports pass at the new commit, and the verifier records it for production-deployment.

### Verification required

- production-deployment: manual review by the verifier


## documentation: 5 of 6 check(s) passed; 1 not run or inconclusive

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): documentation-accurate, public-docs-accurate, upgrade-rollback-uninstall-docs
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate, public-docs-accurate, upgrade-rollback-uninstall-docs
- Evidence: ev-one-small-ui-documentation-9a13c9e-01905eb8

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ui --collector documentation
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: accuracy against behaviour (whether the documentation matches the product is a manual review)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The documentation collector reports pass at the new commit, and the verifier records it for documentation-accurate, public-docs-accurate, upgrade-rollback-uninstall-docs.

### Verification required

- documentation-accurate: manual review by the verifier
- public-docs-accurate: manual review by the verifier
- upgrade-rollback-uninstall-docs: manual review by the verifier


## lint, format and types: project code was not executed

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-ui-lint-format-types-9a13c9e-97d94267

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ui --collector lint-format-types
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

execution is disabled for this run (pass --execute in an isolated job to run project commands)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The lint-format-types collector reports pass at the new commit, and the verifier records it for automated-checks.

### Verification required

- automated-checks: re-executed by the verifier


## release packaging: 1 of 10 check(s) failed

- Project: one-small-ui (https://github.com/WasteOfADrumBum/one-small-ui)
- Commit: 9a13c9e22d094a95364262a1ae89f666febac892
- Gate(s): ci-release-pipeline, clean-consumer-install, package-archive-inspection, package-metadata-exports, versioning-changelog
- Severity: medium; kind: defect; release impact: blocks verification of ci-release-pipeline, clean-consumer-install, package-archive-inspection, package-metadata-exports, versioning-changelog
- Evidence: ev-one-small-ui-release-packaging-9a13c9e-03de7b03

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ui --collector release-packaging
```

### Root cause

publish workflow: no workflow runs npm publish (1 workflow(s))

### Failure reason

failed: publish workflow

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The release-packaging collector reports pass at the new commit, and the verifier records it for ci-release-pipeline, clean-consumer-install, package-archive-inspection, package-metadata-exports, versioning-changelog.

### Verification required

- ci-release-pipeline: manual review by the verifier
- clean-consumer-install: manual review by the verifier
- package-archive-inspection: re-executed by the verifier
- package-metadata-exports: re-executed by the verifier
- versioning-changelog: re-executed by the verifier

