import { Hono } from 'hono'

type Bindings = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Bindings }>()

app.get('/api/hello', (c) => {
  const country = c.req.raw.cf?.country ?? 'unknown'
  const colo = c.req.raw.cf?.colo ?? 'unknown'
  return c.json({
    message: 'Hello from Hono on Cloudflare Workers',
    country,
    datacenter: colo,
    timestamp: new Date().toISOString(),
  })
})

app.get('/api/time', (c) => {
  return c.json({ now: new Date().toISOString() })
})

app.post('/api/echo', async (c) => {
  const body = await c.req.json().catch(() => ({ error: 'invalid JSON body' }))
  return c.json({ youSent: body })
})

app.get('/api/status', (c) => {
  return c.json({
    status: 'ok',
    uptime: 'always',
    runtime: 'Cloudflare Workers',
  })
})

app.notFound((c) => c.json({ error: 'Not found' }, 404))

export default app
