# Cortex 2.0.0: completion checklist

Derived as of 2026-12-19T19:30:00Z. Status: Not eligible for release. 0 of 19 applicable gates independently verified (0%); 17 open blocker(s).

1. [ ] Test the critical workflows on the candidate commit (critical-workflows, e2e-critical-workflows) and have the verifier record the result.
2. [ ] Independently re-check the builder evidence for backup-recovery, audit-logging; produce evidence for authentication; then verify critical-workflows once their blockers are resolved.
3. [ ] Re-collect current evidence for api-integration-security on the release candidate and have the verifier re-check it.
4. [ ] Re-collect current evidence for authorization-boundaries on the release candidate and have the verifier re-check it.
5. [ ] Re-collect current evidence for automated-checks on the release candidate and have the verifier re-check it.
6. [ ] Re-collect current evidence for deployment-rollback on the release candidate and have the verifier re-check it.
7. [ ] Re-collect current evidence for documentation-accurate on the release candidate and have the verifier re-check it.
8. [ ] Re-collect current evidence for e2e-critical-workflows on the release candidate and have the verifier re-check it.
9. [ ] Re-collect current evidence for integration-failure-handling on the release candidate and have the verifier re-check it.
10. [ ] Re-collect current evidence for keyboard-screen-reader on the release candidate and have the verifier re-check it.
11. [ ] Re-collect current evidence for production-deployment on the release candidate and have the verifier re-check it.
12. [ ] Re-collect current evidence for responsive-layouts on the release candidate and have the verifier re-check it.
13. [ ] Re-collect current evidence for scope-complete on the release candidate and have the verifier re-check it.
14. [ ] Re-collect current evidence for security-privacy-review on the release candidate and have the verifier re-check it.
15. [ ] Re-collect current evidence for sensitive-data-handling on the release candidate and have the verifier re-check it.
16. [ ] Re-collect current evidence for wcag-22-aa on the release candidate and have the verifier re-check it.
17. [ ] Joshua Small reviews the evidence and approves or declines the release (recorded in a registry PR).
18. [ ] Only after approval: publish or deploy, then verify production-deployment and record the result in the registry.
