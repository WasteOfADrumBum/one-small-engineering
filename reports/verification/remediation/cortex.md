# Cortex: issue reports

As of 2026-12-21T06:51:17Z, commit 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: cortex (https://github.com/WasteOfADrumBum/cortex-brain-task)
- Commit: 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-cortex-accessibility-6a00b71-e741c260

### Reproduction

```text
node scripts/verify/cli.mjs run --project cortex --collector accessibility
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

- Project: cortex (https://github.com/WasteOfADrumBum/cortex-brain-task)
- Commit: 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec
- Gate(s): automated-checks, critical-workflows, e2e-critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows, e2e-critical-workflows
- Evidence: ev-cortex-build-test-6a00b71-8f665894

### Reproduction

```text
node scripts/verify/cli.mjs run --project cortex --collector build-test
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


## deployment health: 2 of 3 check(s) passed; 1 not run or inconclusive

- Project: cortex (https://github.com/WasteOfADrumBum/cortex-brain-task)
- Commit: 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec
- Gate(s): deployment-rollback, production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of deployment-rollback, production-deployment
- Evidence: ev-cortex-deployment-health-6a00b71-f1ae33f3

### Reproduction

```text
node scripts/verify/cli.mjs run --project cortex --collector deployment-health
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: deployed revision matches the commit (the deployed revision is not exposed to an anonymous check; the verifier confirms it in the hosting dashboard)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The deployment-health collector reports pass at the new commit, and the verifier records it for deployment-rollback, production-deployment.

### Verification required

- deployment-rollback: manual review by the verifier
- production-deployment: manual review by the verifier


## documentation: 3 of 4 check(s) passed; 1 not run or inconclusive

- Project: cortex (https://github.com/WasteOfADrumBum/cortex-brain-task)
- Commit: 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec
- Gate(s): documentation-accurate
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate
- Evidence: ev-cortex-documentation-6a00b71-4d52c39e

### Reproduction

```text
node scripts/verify/cli.mjs run --project cortex --collector documentation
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

- Project: cortex (https://github.com/WasteOfADrumBum/cortex-brain-task)
- Commit: 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-cortex-lint-format-types-6a00b71-26a1cb72

### Reproduction

```text
node scripts/verify/cli.mjs run --project cortex --collector lint-format-types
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

- Project: cortex (https://github.com/WasteOfADrumBum/cortex-brain-task)
- Commit: 6a00b71260ccf3b7d1324efd3b37ecaf2ea657ec
- Gate(s): none (context)
- Severity: low; kind: evidence-gap; release impact: context only; no gate depends on it
- Evidence: ev-cortex-repo-structure-6a00b71-21376904

### Reproduction

```text
node scripts/verify/cli.mjs run --project cortex --collector repo-structure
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

