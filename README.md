# test-cloudflare-workers

Minimal Cloudflare Workers demo using Hono (TypeScript) with static asset serving. Shows that a single Workers project can serve static files AND handle API routes.

## What's here

| File | Purpose |
|---|---|
| `src/index.ts` | Hono app with `/api/*` routes |
| `public/index.html` | Static landing page that calls the API |
| `public/style.css` | Styling for the static page |
| `wrangler.jsonc` | Workers project config (includes the `assets` binding) |
| `package.json` | Deps: `hono`, `wrangler`, `@cloudflare/workers-types` |
| `tsconfig.json` | TypeScript config |

## Setup

```bash
npm install
```

## Run locally

```bash
npm run dev
# or: npx wrangler dev
```

Wrangler will start a local edge runtime. Open **http://localhost:8787** — you'll see the static page calling `/api/hello` and rendering the JSON response.

Try the endpoints:

```bash
curl http://localhost:8787/api/hello
curl http://localhost:8787/api/time
curl -X POST http://localhost:8787/api/echo \
  -H "content-type: application/json" \
  -d '{"hello":"world"}'
```

## Deploy to Cloudflare

```bash
npm run deploy
# or: npx wrangler deploy
```

First-time deploy will prompt you to log in. After that, it ships globally in seconds.

## How routing works

Cloudflare Workers with the `assets` binding routes requests like this:

1. Request hits the edge.
2. Workers checks `./public` for a matching static file. **If found, it's served directly — your Worker code never runs.**
3. If no asset matches, Hono (`src/index.ts`) runs.
4. Hono's route table handles `/api/*`; anything else falls through to `app.notFound(...)`.

This means you don't need to write asset-fallback code in Hono. The runtime handles it.

## Key things this demo is showing

- **One project, static + backend.** This is the model Cloudflare is pushing for new projects.
- **Zero cold starts.** V8 isolates, not containers.
- **Tiny footprint.** `src/index.ts` is ~25 lines and replaces what would be an Express app on a server.
- **Edge metadata is free.** `/api/hello` pulls country/datacenter from the request without any geo-IP service.

## Docs

- Workers overview: https://developers.cloudflare.com/workers/
- Static Assets: https://developers.cloudflare.com/workers/static-assets/
- Routing: https://developers.cloudflare.com/workers/static-assets/routing/worker-script/
- Wrangler config: https://developers.cloudflare.com/workers/wrangler/configuration/
- Hono on Workers: https://hono.dev/docs/getting-started/cloudflare-workers
