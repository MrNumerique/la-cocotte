import { deleteEvent } from '@/app/lib/events'
import { verifySession } from '@/app/lib/session'

export const DELETE = async (
  _req: Request,
  { params }: { params: Promise<{ id: string }> }
) => {
  if (!(await verifySession())) {
    return new Response(null, { status: 401 })
  }

  const { id } = await params
  const deleted = await deleteEvent(id)

  if (!deleted) return new Response(null, { status: 404 })
  return new Response(null, { status: 204 })
}
