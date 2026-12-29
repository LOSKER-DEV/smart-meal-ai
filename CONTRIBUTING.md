# Contributing to Smart Meal AI

Thank you for helping improve Smart Meal AI.

## Before you start

- Search existing issues and pull requests to avoid duplicate work.
- For a large feature, open an issue first and describe the user problem, proposed behavior, and security or privacy impact.
- Never commit API keys, tokens, passwords, `.env` files, personal data, local databases, or generated user recipes.

## Development

Requirements: Node.js 20 or newer. There are no package dependencies to install.

```bash
npm start
npm run check
```

Keep the application dependency-light. New dependencies require a clear benefit, license review, and security review.

## Recipe contributions

Recipe templates should:

- Use ordinary, affordable ingredients.
- Avoid tuna and respect the project's whole-egg and full-fat-yogurt preferences where relevant.
- Vary cuisine, protein source, and cooking form rather than renaming near-duplicates.
- Include realistic quantities, instructions, equipment, and substitutions.
- Treat nutrition and cost values as estimates.
- Add tests when generation, filtering, scaling, or distribution behavior changes.

## Pull requests

1. Fork the repository and create a focused branch.
2. Make the smallest coherent change.
3. Run `npm run check`.
4. Describe what changed, why, and how it was tested.
5. Call out any security, privacy, licensing, or nutrition-accuracy implications.

Maintainers review every external contribution before merging. Do not expect direct write access to the main repository.

## Security reports

Do not open a public issue for a vulnerability. Follow [SECURITY.md](SECURITY.md).
