# Smart Meal AI

An open-source smart meal planner that creates delicious, filling and varied recipes based on calorie budgets, nutritional goals, food preferences and available ingredients.

Smart Meal AI is an Arabic-first, right-to-left, mobile-friendly web application. It turns the calories remaining in a day into satisfying meals and snacks using ordinary ingredients commonly available in Saudi supermarkets such as Panda and Othaim. The built-in local recipe engine works without an account, database, package installation, or external AI service.

## Features

- Daily calorie target, consumed calories, automatic remaining-calorie calculation, and manual remaining-calorie entry.
- Flexible distributions: one large meal, two meals, meal plus snack, two meals plus snack, three smaller meals, or a custom distribution with sliders and numeric inputs.
- A local generation engine with varied cuisines and forms, including pasta, loaded potatoes, wraps, quesadillas, homemade pizza, rice and bulgur dishes, egg dishes, casseroles, soups, curries, and skillet meals.
- Protein variety across eggs, beef, chicken, shrimp, dairy, lentils, beans, and chickpeas. Chicken is not used in every recipe.
- Satiety scoring based on protein density, fiber density, and food volume.
- “What do I have at home?” ingredient selection and ingredient exclusions.
- Snack generation that participates in the same calorie budget.
- Recipe details with ingredient quantities in grams or millilitres, raw/cooked/as-served state, per-ingredient calories, total calories, protein, carbohydrates, fat, fiber, cooking time, equipment, instructions, substitutions, and labelled nutrition and cost estimates.
- Favorites, disliked recipes, tried/hidden state, history, and taste/satiety ratings stored only in the browser, with a clear-history/ratings control. Ratings and recent history influence future recommendations and reduce repetition.
- Optional English ingredient names.
- Optional backend-only AI provider integration. The application remains fully functional without it.

## Technology stack

- Node.js 20 or newer, using only built-in modules.
- Vanilla HTML, CSS, and JavaScript modules.
- Browser `localStorage` for favorites, history, and ratings; users can clear this data from the library section.
- Node's built-in test runner.

There are currently no runtime or development package dependencies, so `npm install` is not required.

## Run locally

```bash
git clone <repository-url>
cd smart-meal-ai
npm start
```

Open <http://127.0.0.1:3000>.

To use another port or bind address:

```bash
PORT=8080 HOST=0.0.0.0 npm start
```

Only bind to `0.0.0.0` when you intentionally want other devices on the network to reach the app. Put a production deployment behind HTTPS and a reverse proxy or platform that provides TLS, request limits, and process supervision.

## Configuration

Copy `.env.example` to `.env` for local reference if desired, then export the variables in your shell or configure them in your hosting platform. The server reads process environment variables directly; it does not load `.env` automatically.

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | HTTP port. Defaults to `3000`. |
| `HOST` | No | Bind address. Defaults to `127.0.0.1`. |
| `AI_API_KEY` | No | Enables the optional backend AI endpoint. Never expose this in frontend code. |
| `AI_API_URL` | No | OpenAI-compatible chat-completions endpoint. |
| `AI_MODEL` | No | Provider model name. |

### Optional AI provider

`POST /api/ai/generate` is disabled unless `AI_API_KEY` is set on the server. The key is read only by `server.js`, sent only to the configured provider, and never returned to the browser. Do not place a real key in source code, issues, screenshots, client-side JavaScript, or a committed `.env` file.

The local engine is the default and does not need an AI key.

## Tests and checks

```bash
npm test
npm run check
```

The test suite covers reference scenarios—1200 kcal as one meal, 1200 kcal as a 900 kcal meal plus 300 kcal snack, 800 kcal as two meals, and at-home generation from eggs, potatoes, cheese, yogurt, and bread—plus calorie adherence, exclusions, distribution validation, anti-repeat behavior, HTML escaping, security headers, path traversal protection, and the AI-disabled response.

## Nutrition and cost disclaimer

Nutrition values are generic per-100g/ml reference estimates. Actual values vary by brand, cut of meat, cooking method, drained weight, and portion measurement. Costs are rough Saudi-riyal estimates, not live Panda or Othaim prices. Always check product labels, allergens, and food-safety guidance. This project is not medical advice.

## Project structure

```text
.
├── public/
│   ├── index.html
│   ├── styles.css
│   └── js/
│       ├── app.js        # Arabic RTL interface and browser state
│       └── engine.js     # Ingredient catalog and local recipe engine
├── tests/
│   ├── engine.test.js
│   └── server.test.js
├── docs/
│   ├── SECURITY_AUDIT.md
│   └── PUBLICATION_CHECKLIST.md
├── server.js             # Static server and optional backend AI endpoint
└── package.json
```

## Contributing

Contributions are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), keep changes focused, add or update tests, and never commit secrets or personal data. External contributions should be submitted through pull requests and reviewed before merging.

## Roadmap

- Expand the recipe template library while preserving genuine variety.
- Add import/export for favorites and ratings.
- Add optional barcode or product-label nutrition overrides.
- Add more regional ingredient catalogs.
- Add accessibility and localization improvements.
- Evaluate a reviewed, privacy-preserving hosted AI mode.

## License

MIT. See [LICENSE](LICENSE). Copyright (c) 2026 LOSKER.
