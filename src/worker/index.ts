import { Hono } from 'hono'

import { PROJECTS } from '../content'
import { validateApplication, validateBrief, validateSubscribe, type FieldErrors } from '../shared/validation'

// The Worker in front of the static site. The form routes validate input and
// return a reference; connect them to email, a CRM or a D1 table to keep the
// enquiries. Everything else falls through to the built assets (SPA mode).
type Env = {
  ASSETS: Fetcher
}

const app = new Hono<{ Bindings: Env }>()

const reference = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8).toUpperCase()}`

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json()
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null
  } catch {
    return null
  }
}

const invalid = (fieldErrors: FieldErrors) => Response.json({ error: 'لطفاً بخش‌های مشخص‌شده را بررسی کنید.', fieldErrors }, { status: 422 })
const badJson = () => Response.json({ error: 'یک شیء JSON بفرستید.' }, { status: 400 })

app.get('/api/health', (c) => c.json({ ok: true }))

app.get('/api/projects', (c) =>
  c.json({
    projects: PROJECTS.map(({ slug, name, city, country, year, typology, status, area }) => ({ slug, name, city, country, year, typology, status, area })),
  }),
)

// "Start a project" brief.
app.post('/api/enquiries', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateBrief(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('PL') }, 201)
})

// Job applications from /careers.
app.post('/api/applications', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateApplication(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true, reference: reference('AP') }, 201)
})

// Footer newsletter signup.
app.post('/api/subscribe', async (c) => {
  const body = await readBody(c.req.raw)
  if (!body) return badJson()
  const errors = validateSubscribe(body)
  if (Object.keys(errors).length) return invalid(errors)
  return c.json({ ok: true }, 201)
})

app.all('/api/*', (c) => c.json({ error: 'پیدا نشد' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
