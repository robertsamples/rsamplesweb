# Deployment

Two independent Vercel projects behind one Cloudflare-proxied domain.

| Path | Project | Repo |
| --- | --- | --- |
| `robertsamples.com/*` | `rsamplesweb` | this repo |
| `robertsamples.com/antismashtableconverter/*` | `antismashtablewrite` | [antismashtablewrite](https://github.com/robertsamples/antismashtablewrite) |

## 1. This site on Vercel

Import the repo at [vercel.com/new](https://vercel.com/new) and accept every default:

| Setting | Value |
| --- | --- |
| Framework Preset | **Next.js** (auto-detected) |
| Root Directory | `./` |
| Build Command | default — `next build` |
| Output Directory | default — `.next` |
| Install Command | default — `npm install` |
| Node.js Version | default (22.x) |
| Environment Variables | none |

Leave every "Override" toggle off. There is deliberately no `vercel.json` here — zero-config
covers all of it. To pin Node, use `engines.node` in `package.json` or Project Settings, not
`vercel.json`: `nodeVersion` is not a key in that schema, and the schema sets
`additionalProperties: false`, so it fails validation.

Then add `robertsamples.com` and `www.robertsamples.com` under **Settings → Domains**. Vercel
prints the DNS records to create.

## 2. Cloudflare

DNS for `robertsamples.com` sits in Cloudflare. Add the records Vercel asked for — typically:

- `robertsamples.com` → `CNAME` (or `A`) to the Vercel target, **proxied** (orange cloud)
- `www` → `CNAME` `cname.vercel-dns.com`, proxied

SSL/TLS mode must be **Full (strict)**; Flexible causes a redirect loop against Vercel.

The proxy has to be on for the Worker route in the next step to fire.

## 3. The antiSMASH tool under `/antismashtableconverter/`

Import [antismashtablewrite](https://github.com/robertsamples/antismashtablewrite) as its own
Vercel project. This one is **not** a framework app — it is a static `public/` directory plus
one serverless function:

| Setting | Value |
| --- | --- |
| Framework Preset | **Other** |
| Root Directory | `./` |
| Build Command | leave empty (there is no `build` script) |
| Output Directory | `public` |
| Install Command | default — `npm install` |

`api/table.js` is picked up as a serverless function automatically because it sits in `/api`
at the project root; that happens regardless of the output directory. So `public/index.html`
is served at `/` and the handler at `/api/table`, which is what the page's relative form
action expects.

Set one environment variable:

```
ANTISMASH_ALLOWED_HOSTS=antismash.secondarymetabolites.org
```

Without it the endpoint will fetch arbitrary public URLs on behalf of callers.

That repo's `vercel.json` raises the function's `maxDuration` to 60 s, which is valid config —
but if the deploy is rejected over the duration limit, that is a plan/Fluid-compute setting,
not a config error.

Then follow its README to publish the Worker in `cloudflare/worker.js` with `UPSTREAM` set to
this project's production URL and the route `robertsamples.com/antismashtableconverter*`.

Until that Worker route exists, the "Open the tool" link on `/tools` 404s.

## Checks after a domain change

```bash
curl -sI https://robertsamples.com | head -1
curl -sI https://robertsamples.com/antismashtableconverter/ | head -1
```
