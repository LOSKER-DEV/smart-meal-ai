# Publication Checklist

This repository package was prepared locally for an owner-authorized public launch. Items that require GitHub account/repository settings remain unchecked until verified in GitHub.

## Before approval

- [x] Confirm repository name: `smart-meal-ai`.
- [x] Confirm description: “An open-source smart meal planner that creates delicious, filling and varied recipes based on calorie budgets, nutritional goals, food preferences and available ingredients.”
- [x] Confirm the MIT copyright holder in `LICENSE`: LOSKER.
- [ ] Review `README.md`, `docs/SECURITY_AUDIT.md`, and the final file tree.
- [x] Confirm no personal profile defaults, private data, local databases, or generated user recipes are included. Calorie defaults/examples were neutralized to 2000/800/1200.
- [ ] Run `npm run check`.
- [ ] Run a final secret scan across the working tree and Git history.
- [x] Confirm the default branch is `main`.
- [x] Pin GitHub Actions to full commit SHAs (checkout/setup-node v4.4.0).

## Repository creation and push

- [ ] Create or select the intended GitHub repository without overwriting an existing project.
- [ ] Push the reviewed local commits to `main` only after owner approval.
- [ ] Verify the pushed tree matches the reviewed local tree.
- [x] Owner explicitly approved public visibility for launch.

## GitHub protection settings

Configure where supported by the account plan:

- [ ] Protect `main`.
- [ ] Require pull requests before merging.
- [ ] Require at least one approving review for external contributions.
- [ ] Dismiss stale approvals when new commits are pushed.
- [ ] Require the CI status checks to pass before merging.
- [ ] Block force pushes and branch deletion.
- [ ] Do not grant write or administrator access to unknown contributors.
- [ ] Enable Dependabot alerts and security updates.
- [ ] Enable secret scanning and push protection.
- [ ] Enable private vulnerability reporting.
- [ ] Review Actions permissions and default workflow token permissions; keep them read-only unless a workflow needs more.

## After making it public

- [ ] Verify public visibility and the repository URL.
- [ ] Verify README rendering, license detection, issue templates, and pull request template.
- [ ] Verify CI runs successfully on GitHub.
- [ ] Test forking and opening a pull request from a non-owner perspective if possible.
- [ ] Confirm no deployment has an exposed AI key or unauthenticated paid AI endpoint.
- [ ] Monitor Dependabot, secret-scanning, and vulnerability-report notifications.

## Managing contributions

External contributors should fork the repository, create a branch, and open a pull request. Review the diff, discussion, CI results, licensing, security impact, and nutrition claims before approving. Request changes when tests, safety checks, or documentation are missing. Merge only after required checks pass and the change is understood.
