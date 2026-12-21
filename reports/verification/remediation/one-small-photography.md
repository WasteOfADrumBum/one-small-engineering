# One Small Photography: issue reports

As of 2026-12-21T06:51:17Z, commit c1b9f3f6a801810924b59de3788dced657892d58. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-one-small-photography-accessibility-c1b9f3f-eae2a1b7

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-photography --collector accessibility
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: automated accessibility run (no automated accessibility command is configured for this project); manual review (Keyboard, screen reader, zoom and contrast review by a person is required for WCAG 2.2 AA.)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The accessibility collector reports pass at the new commit, and the verifier records it for wcag-22-aa.

### Verification required

- wcag-22-aa: manual review by the verifier


## build and test: project code was not executed

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): automated-checks, critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows
- Evidence: ev-one-small-photography-build-test-c1b9f3f-bac30c70

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-photography --collector build-test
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


## deployment health: 2 of 3 check(s) passed; 1 not run or inconclusive

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of production-deployment
- Evidence: ev-one-small-photography-deployment-health-c1b9f3f-b6c9c436

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-photography --collector deployment-health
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


## documentation: 3 of 4 check(s) passed; 1 not run or inconclusive

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): documentation-accurate
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate
- Evidence: ev-one-small-photography-documentation-c1b9f3f-686f8702

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-photography --collector documentation
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: accuracy against behaviour (whether the documentation matches the product is a manual review)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The documentation collector reports pass at the new commit, and the verifier records it for documentation-accurate.

### Verification required

- documentation-accurate: manual review by the verifier


## lint, format and types: project code was not executed

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-photography-lint-format-types-c1b9f3f-6705588c

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-photography --collector lint-format-types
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


## repository structure: 4 of 5 check(s) passed; 1 not run or inconclusive

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): none (context)
- Severity: low; kind: evidence-gap; release impact: context only; no gate depends on it
- Evidence: ev-one-small-photography-repo-structure-c1b9f3f-1a899be5

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-photography --collector repo-structure
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: license (absent)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The repo-structure collector reports pass.

### Verification required

- None beyond re-collection.


## secret scan: 1 of 3 check(s) failed

- Project: one-small-photography (https://github.com/WasteOfADrumBum/one-small-photography)
- Commit: c1b9f3f6a801810924b59de3788dced657892d58
- Gate(s): security-privacy-review
- Severity: critical; kind: defect; release impact: blocks verification of security-privacy-review
- Evidence: ev-one-small-photography-secret-scan-c1b9f3f-5d88d5c5

### Reproduction

```text
node scripts/verify/cli.mjs collect --project <id> --collector secret-scan
```

### Root cause

credential patterns outside tests and docs: .gitleaks.toml:10 (credentials in URL)

### Failure reason

failed: credential patterns outside tests and docs

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The secret-scan collector reports pass at the new commit, and the verifier records it for security-privacy-review.

### Verification required

- security-privacy-review: manual review by the verifier

