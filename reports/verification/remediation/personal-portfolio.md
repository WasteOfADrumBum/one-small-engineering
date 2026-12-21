# Personal Portfolio: issue reports

As of 2026-12-21T06:51:17Z, commit 942af458b90edc4c45af4854e94599245f8c2c1e. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: personal-portfolio (https://github.com/WasteOfADrumBum/joshsmall-site)
- Commit: 942af458b90edc4c45af4854e94599245f8c2c1e
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-personal-portfolio-accessibility-942af45-46cb8f5b

### Reproduction

```text
node scripts/verify/cli.mjs run --project personal-portfolio --collector accessibility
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

- Project: personal-portfolio (https://github.com/WasteOfADrumBum/joshsmall-site)
- Commit: 942af458b90edc4c45af4854e94599245f8c2c1e
- Gate(s): automated-checks, critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows
- Evidence: ev-personal-portfolio-build-test-942af45-eff7fa5c

### Reproduction

```text
node scripts/verify/cli.mjs run --project personal-portfolio --collector build-test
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


## deployment health: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: personal-portfolio (https://github.com/WasteOfADrumBum/joshsmall-site)
- Commit: 942af458b90edc4c45af4854e94599245f8c2c1e
- Gate(s): production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of production-deployment
- Evidence: ev-personal-portfolio-deployment-health-942af45-1d3347c9

### Reproduction

```text
node scripts/verify/cli.mjs run --project personal-portfolio --collector deployment-health
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: deployment configuration (no deployment configuration file found); deployed revision matches the commit (the deployed revision is not exposed to an anonymous check; the verifier confirms it in the hosting dashboard)

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The deployment-health collector reports pass at the new commit, and the verifier records it for production-deployment.

### Verification required

- production-deployment: manual review by the verifier


## documentation: 1 of 4 check(s) failed

- Project: personal-portfolio (https://github.com/WasteOfADrumBum/joshsmall-site)
- Commit: 942af458b90edc4c45af4854e94599245f8c2c1e
- Gate(s): documentation-accurate
- Severity: low; kind: defect; release impact: blocks verification of documentation-accurate
- Evidence: ev-personal-portfolio-documentation-942af45-0b0cda4f

### Reproduction

```text
node scripts/verify/cli.mjs run --project personal-portfolio --collector documentation
```

### Root cause

README install or usage section: heading naming install, usage, setup or getting started

### Failure reason

failed: README install or usage section

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The documentation collector reports pass at the new commit, and the verifier records it for documentation-accurate.

### Verification required

- documentation-accurate: manual review by the verifier


## lint, format and types: project code was not executed

- Project: personal-portfolio (https://github.com/WasteOfADrumBum/joshsmall-site)
- Commit: 942af458b90edc4c45af4854e94599245f8c2c1e
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-personal-portfolio-lint-format-types-942af45-1696bc64

### Reproduction

```text
node scripts/verify/cli.mjs run --project personal-portfolio --collector lint-format-types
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

- Project: personal-portfolio (https://github.com/WasteOfADrumBum/joshsmall-site)
- Commit: 942af458b90edc4c45af4854e94599245f8c2c1e
- Gate(s): none (context)
- Severity: low; kind: evidence-gap; release impact: context only; no gate depends on it
- Evidence: ev-personal-portfolio-repo-structure-942af45-005cf84c

### Reproduction

```text
node scripts/verify/cli.mjs run --project personal-portfolio --collector repo-structure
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

