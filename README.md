# Counselling Atlas

A practice site for exploring 192 counselling techniques, comparing responses and preparing for mock sessions.

## Preview your changes

Use Node 22.13 or newer. From the repository root, run the following commands to prepare a private local test database and start the development server.

```sh
npm ci
npm run build
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_saved_techniques.sql
npm run dev
```

Run the database command once on a new checkout. Open the local URL shown by the development server. Local sign-in uses a test identity. The [published Atlas](https://counselling-atlas-wheel.frozengeode128.chatgpt.site/) uses ChatGPT sign-in and keeps saved technique IDs under the authenticated account. Case and therapist drafts stay in the page.

## Work together

Create a branch for each change. Test the wheel, worksheets and case navigation, then open a pull request for review. Include only fictional examples. Keep private information out of code, screenshots, issues and comments.

Each hosted site has its own sign-in and storage. GitHub changes require a separate deployment.

## Find the code

The browser files below are in `public/`. The account API lives in `app/api/saved/`, with access checks in `app/saved-techniques.ts` and database migrations in `drizzle/`.

- The home page uses `index.html`, `app.js` and `style.css`.
- The technique guides use `data.js`, the catalogue scripts and `review.js`.
- The Learning Hub uses `learning.js` and `reflection.js`.
- Case Explorer uses `practice-tools.js`, `session-review.js` and `safeguards.js`.
- Keep the files inside `media/` together so the videos and previews work.

Atlas uses word matching and can miss important context. Use fictional cases for practice. Seek qualified supervision for clinical decisions.
