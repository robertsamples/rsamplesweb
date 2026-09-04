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

The tool is its own Vercel project, deployed at
`antismashtableconverter.robertsamples.com`, and this site **rewrites** the path onto it. No
Cloudflare Worker is involved, and the record does not need to be proxied.

Import [antismashtablewrite](https://github.com/robertsamples/antismashtablewrite) as a
separate Vercel project:

| Setting | Value |
| --- | --- |
| Framework Preset | **Other** |
| Root Directory | `./` |
| Build Command | leave empty (there is no `build` script) |
| Output Directory | `public` |
| Install Command | default — `npm install` |

`api/table.js` is picked up as a serverless function automatically because it sits in `/api`
at the project root, regardless of the output directory. Set one environment variable:

```
ANTISMASH_ALLOWED_HOSTS=antismash.secondarymetabolites.org
```

Without it the endpoint will fetch arbitrary public URLs on behalf of callers.

### How the path mounting works

Three pieces in this repo, and all three are load-bearing:

1. **`rewrites()` in [next.config.ts](next.config.ts)** maps
   `/antismashtableconverter/:path*` onto the tool's deployment. This covers the page and its
   `api/table` endpoint in one rule.
2. **`skipTrailingSlashRedirect: true`**, also in `next.config.ts`. The tool's page submits to
   a *relative* `api/table`, so it only resolves correctly from a trailing-slash URL. Next's
   default behaviour is to redirect `/foo/` to `/foo`, which would break the form.
3. **[src/proxy.ts](src/proxy.ts)** redirects the bare `/antismashtableconverter` to the
   trailing-slash form.

Step 3 cannot be a `redirects()` entry in `next.config.ts`: a redirect whose `source` is
`/antismashtableconverter` matches the slashed form too, so it redirects its own target and
loops. For the same reason the proxy builds a plain `URL` — `request.nextUrl.clone()`
re-normalises the pathname and strips the trailing slash straight back off.

To point at a different deployment, change `ANTISMASH_TOOL` at the top of `next.config.ts`.

### Optional: retire the subdomain

`antismashtableconverter.robertsamples.com` still serves the tool directly, so the same page
is reachable at two URLs. To make the path canonical, set the subdomain to **Redirect to
Another Domain** in the tool project's Vercel domain settings, pointing at
`www.robertsamples.com/antismashtableconverter/`.

Note that the tool's own `public/index.html` declares
`<link rel="canonical" href="https://robertsamples.com/antismashtableconverter/">` — the apex,
which now 308s to `www`. Worth updating in that repo.

## Checks after a domain change

```bash
curl -sI https://robertsamples.com | head -1
curl -sI https://robertsamples.com/antismashtableconverter/ | head -1
```
