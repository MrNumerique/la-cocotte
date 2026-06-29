import 'server-only'
import { promises as fs } from 'fs'
import path from 'path'
import { randomUUID } from 'crypto'

const FILE = path.join(process.cwd(), 'data', 'events.json')

export type Event = {
  id: string
  title: string
  date: string       // YYYY-MM-DD
  time?: string      // HH:MM (optionnel)
  location?: string
  description?: string
  image?: string     // chemin public ex: /uploads/events/uuid.jpg
}

export const readEvents = async (): Promise<Event[]> => {
  try {
    const raw = await fs.readFile(FILE, 'utf-8')
    return JSON.parse(raw) as Event[]
  } catch {
    return []
  }
}

const writeEvents = async (events: Event[]) => {
  await fs.writeFile(FILE, JSON.stringify(events, null, 2), 'utf-8')
}

export const createEvent = async (data: Omit<Event, 'id'>): Promise<Event> => {
  const events = await readEvents()
  const event: Event = { id: randomUUID(), ...data }
  events.push(event)
  await writeEvents(events)
  return event
}

export const getEventById = async (id: string): Promise<Event | undefined> => {
  const events = await readEvents()
  return events.find((e) => e.id === id)
}

export const deleteEvent = async (id: string): Promise<boolean> => {
  const events = await readEvents()
  const next = events.filter((e) => e.id !== id)
  if (next.length === events.length) return false
  await writeEvents(next)
  return true
}

export const deletePastEvents = async (): Promise<number> => {
  const today = new Date().toISOString().slice(0, 10)
  const events = await readEvents()
  const next = events.filter((e) => e.date >= today)
  const removed = events.length - next.length
  if (removed > 0) await writeEvents(next)
  return removed
}
