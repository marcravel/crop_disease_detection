# Agrilens website

A static, one-page marketing site for Agrilens. It does not depend on the app (`frontend/`), the backend (`backend/`) or the model. It needs no environment variables and calls no servers.

- Stack: [Astro](https://astro.build) (static output), hand-written CSS using the tokens from `../DESIGN.md`, self-hosted fonts (Inter, Newsreader, Fragment Mono via Fontsource).
- Node: 24.x (see `engines` in `package.json`).

## Commands (run inside `website/`)

| Command | What it does |
|---|---|
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at http://localhost:4321 |
| `npm run build` | Build the static site into `dist/` |
| `npm run preview` | Serve `dist/` locally to check the build |

## Where to edit content

- `src/data/site.ts`: contact email, prototype URL, social links, team. **Leave values empty rather than invent them.** Empty values are handled on the page.
- `src/data/samples.ts`: the four samples in the *illustrative* demo. To use real leaf photos, put licensed images in `public/samples/` and set `image` on a sample.
- `src/components/*.astro`: one file per page section.

## Rules for content

- Accuracy figures must come from `../results/*.json` (currently 96.1% on 2,065 lab test images, macro F1 94.0%; 26.5% on 102 field images).
- The demo is static and must stay labelled "Illustrative demonstration — not a live diagnosis".
- No fake testimonials, logos, partners or statistics.

## Deploying on Vercel

Import the repository in Vercel and set **Root Directory** to `website`. The Astro preset fills in the rest: build command `npm run build`, output directory `dist`. No `vercel.json` is needed.
