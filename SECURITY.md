# Security Policy

## Supported versions

Security fixes are applied to the latest code on the `main` branch. Older snapshots may not receive fixes.

## Reporting a vulnerability

Please do not disclose vulnerabilities in a public issue, pull request, or discussion.

Use GitHub's private vulnerability reporting for this repository when it is enabled. If that option is unavailable, contact the repository owner privately through the contact method listed in the repository profile and include:

- A clear description of the issue and its impact.
- Steps to reproduce it.
- Affected files, endpoints, or versions.
- Any suggested mitigation.

Do not include real credentials, personal data, or data belonging to another person in a report. If a credential may have been exposed, rotate or revoke it immediately and tell the maintainer which type of credential was affected without sending its value.

## Secrets

- Never commit `.env` files, API keys, access tokens, passwords, private keys, or local databases.
- The optional AI key belongs only in the server environment.
- Frontend code must never contain provider credentials.
- If a secret is committed, removing it from the latest commit is not enough: rotate it and purge it from Git history.

## Deployment guidance

- Serve production traffic over HTTPS.
- Keep `HOST=127.0.0.1` behind a reverse proxy unless direct network exposure is intentional.
- Apply platform-level rate limits, request-size limits, logging, and monitoring.
- Review AI provider data handling before enabling the optional AI endpoint.
