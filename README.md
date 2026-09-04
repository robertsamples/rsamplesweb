# robertsamples.com

Personal site for Robert Samples. Next.js (App Router) + Tailwind v4, deployed on Vercel,
served through Cloudflare at `robertsamples.com`.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

Three routes, all statically prerendered: `/` (about), `/publications`, `/tools`.

## Content

Publications live in [`src/data/publications.ts`](src/data/publications.ts) as plain data —
add an entry there and the page picks it up. Author lists, journal details, and DOIs were
taken from Crossref; keep new entries in the same style (newest first, `Last, F. M.`).

## The tools page

`/tools` links to `/antismashtableconverter/`, which is **not** served by this app. That path
is a separate deployment
([antismashtablewrite](https://github.com/robertsamples/antismashtablewrite)) that a Cloudflare
Worker mounts under the same domain. The link is therefore dead in local dev and on Vercel
preview URLs, and only resolves once the Worker route is live. See
[DEPLOYMENT.md](DEPLOYMENT.md).
