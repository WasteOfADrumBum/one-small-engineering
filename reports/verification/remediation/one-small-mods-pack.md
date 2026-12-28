# One Small ModsPack: issue reports

As of 2026-12-28T06:53:55Z, commit 03ab44a4f4be78e8298371eaabdb4d35cf1874a0. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## build and test: project code was not executed

- Project: one-small-mods-pack (https://github.com/WasteOfADrumBum/one-small-mods-pack)
- Commit: 03ab44a4f4be78e8298371eaabdb4d35cf1874a0
- Gate(s): automated-checks, critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows
- Evidence: ev-one-small-mods-pack-build-test-03ab44a-833c01b9

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-mods-pack --collector build-test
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


## CI check runs: 1 of 15 check(s) failed

- Project: one-small-mods-pack (https://github.com/WasteOfADrumBum/one-small-mods-pack)
- Commit: 03ab44a4f4be78e8298371eaabdb4d35cf1874a0
- Gate(s): automated-checks
- Severity: high; kind: defect; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-mods-pack-ci-results-03ab44a-52c05893

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-mods-pack --collector ci-results
```

### Root cause

publish: completed/failure

### Failure reason

failed: publish

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The ci-results collector reports pass at the new commit, and the verifier records it for automated-checks.

### Verification required

- automated-checks: re-executed by the verifier


## dependency audit: critical 0, high 1, moderate 0, low 0, info 0

- Project: one-small-mods-pack (https://github.com/WasteOfADrumBum/one-small-mods-pack)
- Commit: 03ab44a4f4be78e8298371eaabdb4d35cf1874a0
- Gate(s): security-privacy-review, supply-chain-review
- Severity: high; kind: defect; release impact: blocks verification of security-privacy-review, supply-chain-review
- Evidence: ev-one-small-mods-pack-dependency-audit-03ab44a-40830f36

### Reproduction

```text
npm audit --json --package-lock-only (at 03ab44a)
```

### Root cause

npm audit: critical 0, high 1, moderate 0, low 0, info 0 across 67 packages

### Failure reason

critical or high advisories: parse5

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The dependency-audit collector reports pass at the new commit, and the verifier records it for security-privacy-review, supply-chain-review.

### Verification required

- security-privacy-review: manual review by the verifier
- supply-chain-review: manual review by the verifier


## documentation: 5 of 6 check(s) passed; 1 not run or inconclusive

- Project: one-small-mods-pack (https://github.com/WasteOfADrumBum/one-small-mods-pack)
- Commit: 03ab44a4f4be78e8298371eaabdb4d35cf1874a0
- Gate(s): documentation-accurate, public-docs-accurate, upgrade-rollback-uninstall-docs
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate, public-docs-accurate, upgrade-rollback-uninstall-docs
- Evidence: ev-one-small-mods-pack-documentation-03ab44a-e8cfb5b7

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-mods-pack --collector documentation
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

- Project: one-small-mods-pack (https://github.com/WasteOfADrumBum/one-small-mods-pack)
- Commit: 03ab44a4f4be78e8298371eaabdb4d35cf1874a0
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-mods-pack-lint-format-types-03ab44a-dfe00fbe

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-mods-pack --collector lint-format-types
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


## release packaging: 9 of 10 check(s) passed; 1 not run or inconclusive

- Project: one-small-mods-pack (https://github.com/WasteOfADrumBum/one-small-mods-pack)
- Commit: 03ab44a4f4be78e8298371eaabdb4d35cf1874a0
- Gate(s): ci-release-pipeline, clean-consumer-install, package-archive-inspection, package-metadata-exports, versioning-changelog
- Severity: low; kind: evidence-gap; release impact: blocks verification of ci-release-pipeline, clean-consumer-install, package-archive-inspection, package-metadata-exports, versioning-changelog
- Evidence: ev-one-small-mods-pack-release-packaging-03ab44a-e89e644c

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-mods-pack --collector release-packaging
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: npm pack contents (execution is disabled for this run (pack runs the build))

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

