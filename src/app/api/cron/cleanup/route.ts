import { deletePastEvents } from '@/app/lib/events'

export const POST = async (req: Request) => {
  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${process.env.CRON_SECRET}`) {
    return new Response(null, { status: 401 })
  }

  const removed = await deletePastEvents()
  return Response.json({ removed })
}
