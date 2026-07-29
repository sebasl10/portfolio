# Portfolio

Personal portfolio site — Next.js App Router, statically generated, deployed on Vercel.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
npm run lint
```

## Replace the placeholder content

The site ships with placeholder copy and images. Everything marked `TODO` needs
your own content before this goes live.

| What | Where |
| --- | --- |
| Name, role, bio, location, "currently" line | `src/data/profile.ts` |
| Email, GitHub, LinkedIn URLs | `src/data/profile.ts` |
| Projects (all copy, links, years) | `src/data/projects.ts` |
| Tech shown per category | `src/data/stack.ts` |
| Jobs and education | `src/data/experience.ts` |
| Profile photo | `public/avatar.jpg` |
| Project screenshots | `public/projects/<slug>.png` |
| Résumé PDF | `public/cv/sebastian-linares-cv.pdf` |

Quick check for anything still unedited:

```bash
grep -rn "TODO" src/data
```

## How it is organised

All content lives in `src/data/*.ts` as typed objects. No page or component
hardcodes copy, so:

- **Adding a project** — append an object to `src/data/projects.ts` and drop a
  screenshot at `public/projects/<slug>.png`. It appears in the grid, gets its
  own `/projects/<slug>` page, joins the tech filter and enters the sitemap
  automatically. Set `featured: true` to also show it on the home page.
- **Adding a technology** — add the slug to `TechSlug` in `src/lib/types.ts`,
  then its label, icon and brand colour in `src/lib/tech.tsx`. TypeScript will
  point at anything you missed.

```
src/
├── app/           routes, metadata, sitemap, OG image
├── components/
│   ├── home/      hero and skills sections
│   ├── layout/    nav, footer, cursor glow
│   ├── project/   project card and filterable grid
│   └── ui/        shared primitives
├── data/          ← all editable content
└── lib/           types, tech registry, site URL
```

## Design notes

- **Layout** — editorial rather than a card grid: a portrait-and-intro hero,
  then numbered sections separated by hairlines. Project cards are the only
  boxed elements.
- **Theme** — single dark theme, no toggle. Tokens are CSS custom properties in
  `src/app/globals.css`, on a raised slate base (`#14161F`) rather than
  near-black. Measured on that background: body text 15.7:1, muted 7.1:1,
  cyan accent 11.5:1.
- **Tech icons** — real brand colours, from the registry in `src/lib/tech.tsx`.
  Three are deliberately not the stock brand hex: C++ (`#00599C` → 2.3:1) and
  CSS (`#663399` → 2.0:1) were too dark to see, and MySQL's thin outline mark
  read weakly at its stock colour. Each is the official hue lightened.
  ChromaDB has no icon in any react-icons set, so its mark is a small inline
  SVG in the same file.
- **Motion** — one staggered entrance per page via CSS keyframes, transform and
  opacity only. `prefers-reduced-motion` cancels the animation in the cascade,
  so content can never be left invisible by a script that did not run.
- **Cursor glow** — mounts only for fine pointers with motion enabled, and
  updates the DOM directly inside a rAF loop rather than through React state.

## Deploying

Push to GitHub, import the repo at [vercel.com/new](https://vercel.com/new).
Build settings are detected automatically.

For a custom domain, add it in the Vercel project settings, then set
`NEXT_PUBLIC_SITE_URL` to that origin (e.g. `https://your-domain.dev`) so
metadata, the sitemap and `robots.txt` point at the right host. Without it the
site falls back to the Vercel-provided URL.
