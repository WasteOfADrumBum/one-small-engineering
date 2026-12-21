# TaskForge: issue reports

As of 2026-12-21T06:51:17Z, commit fbe1b1eca8065a9932e60ef5a4360f4bdb18a819. One section per collector result that is not a pass. Automation proposes no code fix unless a defect's fix is unambiguous; a person decides.

## accessibility: 1 of 3 check(s) passed; 2 not run or inconclusive

- Project: taskforge (https://github.com/WasteOfADrumBum/TaskForge)
- Commit: fbe1b1eca8065a9932e60ef5a4360f4bdb18a819
- Gate(s): wcag-22-aa
- Severity: low; kind: evidence-gap; release impact: blocks verification of wcag-22-aa
- Evidence: ev-taskforge-accessibility-fbe1b1e-4d19d62c

### Reproduction

```text
node scripts/verify/cli.mjs run --project taskforge --collector accessibility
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

- Project: taskforge (https://github.com/WasteOfADrumBum/TaskForge)
- Commit: fbe1b1eca8065a9932e60ef5a4360f4bdb18a819
- Gate(s): automated-checks, critical-workflows, e2e-critical-workflows
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks, critical-workflows, e2e-critical-workflows
- Evidence: ev-taskforge-build-test-fbe1b1e-b38514a1

### Reproduction

```text
node scripts/verify/cli.mjs run --project taskforge --collector build-test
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

- Project: taskforge (https://github.com/WasteOfADrumBum/TaskForge)
- Commit: fbe1b1eca8065a9932e60ef5a4360f4bdb18a819
- Gate(s): deployment-rollback, production-deployment
- Severity: low; kind: evidence-gap; release impact: blocks verification of deployment-rollback, production-deployment
- Evidence: ev-taskforge-deployment-health-fbe1b1e-b6bd2cab

### Reproduction

```text
node scripts/verify/cli.mjs run --project taskforge --collector deployment-health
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

- Project: taskforge (https://github.com/WasteOfADrumBum/TaskForge)
- Commit: fbe1b1eca8065a9932e60ef5a4360f4bdb18a819
- Gate(s): documentation-accurate
- Severity: low; kind: evidence-gap; release impact: blocks verification of documentation-accurate
- Evidence: ev-taskforge-documentation-fbe1b1e-2fe40fd0

### Reproduction

```text
node scripts/verify/cli.mjs run --project taskforge --collector documentation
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

- Project: taskforge (https://github.com/WasteOfADrumBum/TaskForge)
- Commit: fbe1b1eca8065a9932e60ef5a4360f4bdb18a819
- Gate(s): automated-checks
- Severity: low; kind: evidence-gap; release impact: blocks verification of automated-checks
- Evidence: ev-taskforge-lint-format-types-fbe1b1e-ef07a14c

### Reproduction

```text
node scripts/verify/cli.mjs run --project taskforge --collector lint-format-types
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


## secret scan: 2 of 3 check(s) passed; 1 not run or inconclusive

- Project: taskforge (https://github.com/WasteOfADrumBum/TaskForge)
- Commit: fbe1b1eca8065a9932e60ef5a4360f4bdb18a819
- Gate(s): security-privacy-review, sensitive-data-handling
- Severity: low; kind: evidence-gap; release impact: blocks verification of security-privacy-review, sensitive-data-handling
- Evidence: ev-taskforge-secret-scan-fbe1b1e-ca10c434

### Reproduction

```text
node scripts/verify/cli.mjs collect --project <id> --collector secret-scan
```

### Root cause

Not established. The collector could not decide; see the failure reason.

### Failure reason

not run or inconclusive: credential-shaped values in tests and docs (needs human review (often deliberate fixtures): server/src/ai/ollama.test.ts:111 (credentials in URL); server/src/app.test.ts:62 (credentials in URL))

### Proposed fix

No fix proposed by automation. A person decides the fix.

### Acceptance criteria

The secret-scan collector reports pass at the new commit, and the verifier records it for security-privacy-review, sensitive-data-handling.

### Verification required

- security-privacy-review: manual review by the verifier
- sensitive-data-handling: manual review by the verifier

