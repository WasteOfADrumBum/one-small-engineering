# One Small Studio: issue reports

As of 2026-12-21T06:51:17Z, commit b1b598c028fcbc0adcc7301ccf2dc9beac1640a2. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: one-small-studio (https://github.com/WasteOfADrumBum/one-small-studio)
- Commit: b1b598c028fcbc0adcc7301ccf2dc9beac1640a2
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-one-small-studio-accessibility-b1b598c-a773f2af

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-studio --collector accessibility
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

- Project: one-small-studio (https://github.com/WasteOfADrumBum/one-small-studio)
- Commit: b1b598c028fcbc0adcc7301ccf2dc9beac1640a2
- Gate(s): automated-checks, critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows
- Evidence: ev-one-small-studio-build-test-b1b598c-a5f790a9

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-studio --collector build-test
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

- Project: one-small-studio (https://github.com/WasteOfADrumBum/one-small-studio)
- Commit: b1b598c028fcbc0adcc7301ccf2dc9beac1640a2
- Gate(s): production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of production-deployment
- Evidence: ev-one-small-studio-deployment-health-b1b598c-cedcb290

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-studio --collector deployment-health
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

- Project: one-small-studio (https://github.com/WasteOfADrumBum/one-small-studio)
- Commit: b1b598c028fcbc0adcc7301ccf2dc9beac1640a2
- Gate(s): documentation-accurate
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate
- Evidence: ev-one-small-studio-documentation-b1b598c-41999e7a

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-studio --collector documentation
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

- Project: one-small-studio (https://github.com/WasteOfADrumBum/one-small-studio)
- Commit: b1b598c028fcbc0adcc7301ccf2dc9beac1640a2
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-studio-lint-format-types-b1b598c-1107fbca

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-studio --collector lint-format-types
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

- Project: one-small-studio (https://github.com/WasteOfADrumBum/one-small-studio)
- Commit: b1b598c028fcbc0adcc7301ccf2dc9beac1640a2
- Gate(s): none (context)
- Severity: low; kind: evidence-gap; release impact: context only; no gate depends on it
- Evidence: ev-one-small-studio-repo-structure-b1b598c-640bb0f2

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-studio --collector repo-structure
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

