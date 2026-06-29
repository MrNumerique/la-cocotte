'use server'
import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'
import { createEvent, deleteEvent, getEventById } from '@/app/lib/events'
import { verifySession } from '@/app/lib/session'
import { revalidatePath } from 'next/cache'

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']
const UPLOADS_DIR = path.join(process.cwd(), 'public', 'uploads', 'events')

export const createEventAction = async (_: unknown, formData: FormData) => {
  if (!(await verifySession())) return { error: 'Non autorisé.' }

  const title = formData.get('title')?.toString().trim() ?? ''
  const date = formData.get('date')?.toString().trim() ?? ''
  const time = formData.get('time')?.toString().trim() || undefined
  const location = formData.get('location')?.toString().trim() || undefined
  const description = formData.get('description')?.toString().trim() || undefined

  if (!title || !date) return { error: 'Le titre et la date sont requis.' }

  let image: string | undefined
  const file = formData.get('image') as File | null
  if (file && file.size > 0) {
    if (!ALLOWED_TYPES.includes(file.type)) {
      return { error: 'Format image non supporté (jpg, png, webp, gif uniquement).' }
    }
    const ext = file.name.split('.').pop()?.toLowerCase() ?? 'jpg'
    const filename = `${randomUUID()}.${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())
    await fs.writeFile(path.join(UPLOADS_DIR, filename), buffer)
    image = `/uploads/events/${filename}`
  }

  await createEvent({ title, date, time, location, description, image })
  revalidatePath('/evenements')
  revalidatePath('/admin')
  return { success: true }
}

export const deleteEventAction = async (formData: FormData) => {
  if (!(await verifySession())) return
  const id = formData.get('id')?.toString() ?? ''

  const event = await getEventById(id)
  await deleteEvent(id)

  if (event?.image) {
    const filepath = path.join(process.cwd(), 'public', event.image)
    await fs.unlink(filepath).catch(() => {})
  }

  revalidatePath('/evenements')
  revalidatePath('/admin')
}
