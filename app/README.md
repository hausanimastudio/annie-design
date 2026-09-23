# Annie Design app

The web app (D16): upload a room photo, pick a style, get the room restyled with buyable
changes. Placeholder name (Q17). Next.js for local development; Vercel, Neon and OpenRouter
are launch-stage infrastructure, not part of the current local test workflow. Thai and
English from day one (D24).

## Run

```bash
cd app
cp .env.example .env.local   # keep USE_PLACEHOLDER=true for zero-cost local testing
npm install
npm run dev
```

`/` landing, `/try` upload and restyle, `/api/health` shows what is configured,
`/api/locale?l=th` switches language (cookie).

`USE_PLACEHOLDER=true` makes every restyle use a saved local output and prevents
all image-generation and vision API requests. Set it to `false` only when Annie
explicitly approves paid live generation; then `OPENROUTER_API_KEY` is required.

## Local-only development

Run the app locally with `npm run dev`. Do not deploy it to Vercel unless Annie explicitly
asks to prepare a launch. The existing Vercel project is owned by Vincent and Annie is not
currently a team member (D29).

## Future Vercel deployment

When Annie is ready to launch, the Vercel project is `annie-design` under scope `vinnycorp`
(Q15). From `app/`:

```bash
npx vercel --scope vinnycorp          # preview
npx vercel --scope vinnycorp --prod   # production
npx vercel env add OPENROUTER_API_KEY production --scope vinnycorp
```

The Vercel project's root directory is `app/`, because this repo is a knowledge base
with the app inside it.

## Where things are

| Path | What |
| --- | --- |
| `src/messages/en.json`, `th.json` | Every UI string. Keys must match. Annie owns Thai (T28). |
| `src/lib/i18n.ts` | Cookie-based locale, no library. |
| `src/lib/styles.ts` | The style set: placeholders until Q13. Prompt fragments live here. |
| `src/lib/openrouter.ts` | Image generation; model from `IMAGE_MODEL` so the D26 fan-out is config. |
| `src/lib/db.ts`, `db/schema.sql` | Neon client and the MVP tables (generations, leads). Not yet used. |
| `src/app/api/generate` | Bare restyle: photo plus style in, image out. No free tier yet (T29), no products yet (T22). |
| `src/app/try` | The upload form (client component) and page. |

## Not here yet

Free tier and email wall (T29), product catalogue and labels (T22), storage of outputs,
share pages, gallery, admin view, brand (T13), a name (Q17). See `annie-design-plan.md`.
