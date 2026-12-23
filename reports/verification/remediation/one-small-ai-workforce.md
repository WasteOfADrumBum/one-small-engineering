# One Small AI Workforce: issue reports

As of 2026-12-21T06:51:17Z, commit cb25498631b87942871ffd77fee07339ead344c4. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 0 of 3 check(s) passed; 3 not run or inconclusive

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-one-small-ai-workforce-accessibility-cb25498-bcd5b905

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
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): automated-checks, critical-workflows, e2e-critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows, e2e-critical-workflows
- Evidence: ev-one-small-ai-workforce-build-test-cb25498-ab57cf25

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


## dependency audit: critical 3, high 4, moderate 7, low 0, info 0

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): security-privacy-review
- Severity: high; kind: defect; release impact: blocks verification of security-privacy-review
- Evidence: ev-one-small-ai-workforce-dependency-audit-cb25498-a1b753e9

### Reproduction

```text
npm audit --json --package-lock-only (at cb25498)
```

### Root cause

npm audit: critical 3, high 4, moderate 7, low 0, info 0 across 646 packages

### Failure reason

critical or high advisories: @prisma/config, deepmerge-ts, effect, prisma, tinypool, vite, vitest

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The dependency-audit collector reports pass at the new commit, and the verifier records it for security-privacy-review.

### Verification required

- security-privacy-review: manual review by the verifier


## deployment health: 1 of 2 check(s) passed; 1 not run or inconclusive

- Project: one-small-ai-workforce (https://github.com/WasteOfADrumBum/one-small-ai-workforce)
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): deployment-rollback, production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of deployment-rollback, production-deployment
- Evidence: ev-one-small-ai-workforce-deployment-health-cb25498-837e013d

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
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): documentation-accurate
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate
- Evidence: ev-one-small-ai-workforce-documentation-cb25498-21e52f6c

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
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-one-small-ai-workforce-lint-format-types-cb25498-ff5a8233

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
- Commit: cb25498631b87942871ffd77fee07339ead344c4
- Gate(s): none (context)
- Severity: low; kind: evidence-gap; release impact: context only; no gate depends on it
- Evidence: ev-one-small-ai-workforce-repo-structure-cb25498-1bd7fc59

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

