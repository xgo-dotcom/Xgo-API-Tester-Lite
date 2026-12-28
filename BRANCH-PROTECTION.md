# Branch Protection — Xgo API Tester Lite

Recommended settings for the `main` branch on GitHub, matching the
ask-first / pull-request-only rule in `CONTRIBUTING.md`:

- Require a pull request before merging into `main`.
- Require at least **1 approval** before merging, from the code owner
  (Joel Garland / moelzy, see `CODEOWNERS`).
- Require review from Code Owners.
- Dismiss stale pull request approvals when new commits are pushed.
- Require status checks to pass before merging, including:
  - `node test.js` (80+ checks) passing.
- Require branches to be up to date before merging.
- Block force pushes to `main`.
- Block deletions of `main`.
- Do not allow bypassing the above settings; moelzy merges approved
  pull requests himself.

These settings are applied in the repository's GitHub settings
(Settings → Branches → Branch protection rules). This file records the
intended policy; it does not change GitHub settings by itself.
