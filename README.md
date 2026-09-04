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

`/tools` links to `/antismashtableconverter/`, which is **not** part of this app. It is a
rewrite onto a separate deployment
([antismashtablewrite](https://github.com/robertsamples/antismashtablewrite)), configured in
[next.config.ts](next.config.ts) and [src/proxy.ts](src/proxy.ts). Because the rewrite targets
the live deployment, the path works in local dev too.

The trailing slash matters — the tool submits to a relative `api/table`. See
[DEPLOYMENT.md](DEPLOYMENT.md) for why that needs `skipTrailingSlashRedirect` plus a proxy
rather than an ordinary redirect.
