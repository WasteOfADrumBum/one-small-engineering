# One Small AI Workforce: issue reports

As of 2026-12-28T06:53:55Z, commit 3bf3725f85ef7538e937dce4666ee1197627600f. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 0 of 3 check(s) passed; 3 not run or inconclusive

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: 3bf3725f85ef7538e937dce4666ee1197627600f
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-one-small-ai-workforce-accessibility-3bf3725-1d5cf564

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ai-workforce --collector accessibility
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: automated accessibility tooling (none declared in package.json); automated accessibility run (no automated accessibility command is configured for this project); manual review (Keyboard, screen reader, zoom and contrast review by a person is required for WCAG 2.2 AA.)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The accessibility collector reports pass at the new commit, and the verifier records it for wcag-22-aa.

### Verification required

- wcag-22-aa: manual review by the verifier


## build and test: project code was not executed

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: 3bf3725f85ef7538e937dce4666ee1197627600f
- Gate(s): automated-checks, critical-workflows, e2e-critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows, e2e-critical-workflows
- Evidence: ev-one-small-ai-workforce-build-test-3bf3725-9bf7e9de

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ai-workforce --collector build-test
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

execution is disabled for this run (pass --execute in an isolated job to run project commands)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The build-test collector reports pass at the new commit, and the verifier records it for automated-checks, critical-workflows, e2e-critical-workflows.

### Verification required

- automated-checks: re-executed by the verifier
- critical-workflows: manual review by the verifier
- e2e-critical-workflows: manual review by the verifier


## deployment health: 1 of 2 check(s) passed; 1 not run or inconclusive

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: 3bf3725f85ef7538e937dce4666ee1197627600f
- Gate(s): deployment-rollback, production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of deployment-rollback, production-deployment
- Evidence: ev-one-small-ai-workforce-deployment-health-3bf3725-eb8e9f2e

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ai-workforce --collector deployment-health
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: health check (no productionUrl in the registry)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The deployment-health collector reports pass at the new commit, and the verifier records it for deployment-rollback, production-deployment.

### Verification required

- deployment-rollback: manual review by the verifier
- production-deployment: manual review by the verifier


## documentation: 3 of 4 check(s) passed; 1 not run or inconclusive

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: 3bf3725f85ef7538e937dce4666ee1197627600f
- Gate(s): documentation-accurate
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate
- Evidence: ev-one-small-ai-workforce-documentation-3bf3725-4d100cd8

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ai-workforce --collector documentation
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

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: 3bf3725f85ef7538e937dce4666ee1197627600f
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-ai-workforce-lint-format-types-3bf3725-b2262f38

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ai-workforce --collector lint-format-types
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

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: 3bf3725f85ef7538e937dce4666ee1197627600f
- Gate(s): none (context)
- Severity: low; kind: evidence-gap; release impact: context only; no gate depends on it
- Evidence: ev-one-small-ai-workforce-repo-structure-3bf3725-91a2a933

### Reproduction

```text
node scripts/verify/cli.mjs run --project one-small-ai-workforce --collector repo-structure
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

