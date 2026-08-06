# AcmeMart Repository Guidelines

## Scope

- Make the smallest change required by the assigned Jira issue.
- Only modify delivery-date logic and its tests.
- Do not modify checkout, payment, or order-processing code.
- Do not add or upgrade dependencies.
- Escalate if changes outside this scope are required.

## Verification

- Every bug fix must include a regression test.
- Test immediately before, at, and after the cutoff.
- Preserve existing weekend and holiday behavior.
- Run tests, type-check, and build.

## Pull Requests

- Include the Jira issue ID.
- Explain the root cause and changed behavior.
- List all verification results.
- When running in Codex Action, leave verified changes in the working tree.
- The GitHub Actions workflow—not Codex—creates the feature branch, commit,
  and pull request.
- Never merge or deploy changes.
