import { readEvents, createEvent } from '@/app/lib/events'
import { verifySession } from '@/app/lib/session'

export const GET = async () => {
  const events = await readEvents()
  return Response.json(events)
}

export const POST = async (req: Request) => {
  if (!(await verifySession())) {
    return new Response(null, { status: 401 })
  }

  const body = await req.json()
  const { title, date, time, location, description } = body

  if (!title?.trim() || !date?.trim()) {
    return Response.json({ error: 'title et date sont requis' }, { status: 400 })
  }

  const event = await createEvent({ title, date, time, location, description })
  return Response.json(event, { status: 201 })
}
