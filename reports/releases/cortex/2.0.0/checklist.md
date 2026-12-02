# Cortex 2.0.0: completion checklist

Derived as of 2026-12-02T05:03:30Z. Status: Not eligible for release. 15 of 18 applicable gates independently verified (83.3%); 4 open blocker(s).

1. [ ] Test the critical workflows on the candidate commit (critical-workflows) and have the verifier record the result.
2. [ ] Then verify critical-workflows, audit-logging once their blockers are resolved.
3. [ ] Resolve blocker approval-undo-not-run: Open: the release package's approve-and-Undo check and its audit-log line need one morning briefing in /Cortex/briefings. None existed when Joshua Small's sign-off was recorded on 2026-12-02 (Drive had no briefings folder and no /Cortex/logs file).
4. [ ] Joshua Small reviews the evidence and approves or declines the release (recorded in a registry PR).
5. [ ] Only after approval: publish or deploy, then verify production-deployment and record the result in the registry.
