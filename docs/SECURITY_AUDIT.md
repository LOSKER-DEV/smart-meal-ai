# Security Audit

Audit date: 2026-12-29  
Scope: portable Smart Meal AI repository package prepared locally before any GitHub push or public release.

## Summary

No real credentials, private keys, personal profile defaults, local databases, or generated user recipes were found in the package. The application has no package dependencies. The optional AI provider key is read only by the backend server and is not exposed to frontend code. The local recipe engine works without the AI endpoint.

This is a focused pre-publication review, not a formal penetration test or a guarantee that the software is vulnerability-free.

## Checks performed

### Secret and personal-data scan

Reviewed tracked and untracked package files and searched for common credential patterns, including OpenAI-style keys, GitHub tokens, AWS access-key IDs, private-key blocks, and non-empty `AI_API_KEY` assignments.

Result:

- No real secret values found.
- `.env.example` contains placeholders only.
- A test restores a previously existing `AI_API_KEY` environment variable after temporarily deleting it; it contains no credential value.
- No personal name, age, weight, height, home location, local database, or generated user recipe history is included.
- Generic Saudi supermarket context is retained because it is a product requirement, not personal data.

Recommended repeat scan before publication:

```bash
git grep -nEI '(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)' -- .
git log --all -p | grep -nEI '(sk-[A-Za-z0-9_-]{16,}|ghp_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY-----)'
```

Pattern scans can produce false positives and cannot prove that every possible secret format is absent. GitHub secret scanning and push protection should still be enabled where available.

### Dependency audit

- Runtime dependencies: none.
- Development dependencies: none.
- `package-lock.json` records the root package only.
- `npm audit --audit-level=low` result during preparation: **0 vulnerabilities**.

GitHub Actions are pinned to full commit SHAs for `actions/checkout` v4.4.0 (`11d5960a326750d5838078e36cf38b85af677262`) and `actions/setup-node` v4.4.0 (`49933ea5288caeca8642d1e84afbd3f7d6820020`), with read-only `contents: read` workflow permissions. Dependabot is configured for GitHub Actions and npm updates.

### Authentication and authorization

The standalone app has no user accounts, sessions, roles, or server-side user records. Favorites, history, and ratings are stored only in the visitor's browser `localStorage`, and the library section provides a clear-history/ratings control with a privacy note. Therefore there is no application-level authentication or authorization boundary to bypass in this package.

If accounts or shared data are added later, authentication, authorization, session handling, CSRF protection, account recovery, and privacy controls require a new security review.

### SQL and database risks

There is no database and no SQL. SQL injection is not applicable to the current implementation.

### XSS and unsafe rendering

- The frontend builds recipe and library content with DOM APIs and `textContent`.
- A source scan found no executable `innerHTML`, `outerHTML`, `document.write`, `eval`, or `new Function` usage. The only `innerHTML` match is a server comment warning future clients not to use it for AI text.
- `escapeHtml` is exported and tested for contexts that need HTML escaping.
- The optional AI endpoint returns provider content as JSON text. Future clients must continue rendering it with `textContent`, not as HTML.

### API and server review

`server.js` includes:

- Static-file path resolution with directory traversal protection.
- Restrictive Content Security Policy, `nosniff`, no-referrer, permissions policy, and frame-ancestors protection.
- A 16 KiB JSON body limit for the optional AI endpoint.
- Input validation for calorie range, meal/snack kind, ingredient count, and string length.
- A simple per-address in-memory rate limit of 60 requests per minute.
- A 20-second upstream AI timeout.
- Generic 500 responses that do not expose stack traces or provider credentials.
- AI endpoint disabled with HTTP 501 when `AI_API_KEY` is absent.

Limitations:

- The in-memory rate limiter resets on restart and does not coordinate across multiple server instances.
- The server itself provides HTTP, not HTTPS. Production deployments need TLS at a reverse proxy or hosting platform.
- There is no authentication on the optional AI endpoint. A public deployment with a paid provider key could be abused despite rate limiting. Before enabling it publicly, add authentication or another abuse-control layer, provider spending limits, monitoring, and platform rate limits.
- `AI_API_URL` is operator-controlled configuration. Operators must use a trusted HTTPS provider endpoint; an untrusted URL could receive the configured key and request data.

### Privacy

- No analytics, tracking pixels, external fonts, or hotlinked images are included.
- Recipe visuals are CSS/emoji-based rather than copied food photography.
- Browser history and ratings stay in `localStorage`, can be cleared from the library section, and are not sent to the server by the local engine. The optional AI endpoint receives only validated calorie, ingredient, and exclusion inputs when an operator enables it. When enabled, validated calorie, ingredient, and exclusion inputs are sent to the configured AI provider.
- Operators enabling AI must review the provider's retention, training, regional, and privacy terms.

### Licensing and intellectual property

- Application code and documentation in this package were prepared as original project material.
- No copied recipe text, food photography, logos, fonts, or third-party source files are included.
- There are no package dependencies whose licenses need attribution.
- GitHub Actions are external CI tools, not distributed application code.
- `LICENSE` uses MIT with copyright attribution to LOSKER, as authorized by the repository owner.

## Unresolved risks and decisions

1. Confirm the new GitHub noreply email from account email settings before any history rewrite; do not invent it.
2. Do not enable the optional AI endpoint on a public deployment without authentication/abuse controls and provider spending limits.
3. Configure HTTPS, monitoring, and platform rate limits for any hosted deployment.
4. Enable GitHub branch protection, required reviews/checks, Dependabot alerts, secret scanning, push protection, and private vulnerability reporting after repository creation, subject to account plan availability.
5. Nutrition and cost values are estimates and require ongoing review against authoritative nutrition data and current local prices.
