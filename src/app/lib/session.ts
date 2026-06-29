import 'server-only'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

const key = new TextEncoder().encode(process.env.SESSION_SECRET)
const COOKIE = 'admin_session'
const DURATION_MS = 8 * 60 * 60 * 1000 // 8h

export const createSession = async () => {
  const expiresAt = new Date(Date.now() + DURATION_MS)
  const token = await new SignJWT({ admin: true })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(expiresAt)
    .sign(key)

  const store = await cookies()
  store.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    expires: expiresAt,
    path: '/',
  })
}

export const deleteSession = async () => {
  const store = await cookies()
  store.delete(COOKIE)
}

export const verifySession = async (): Promise<boolean> => {
  const store = await cookies()
  const token = store.get(COOKIE)?.value
  if (!token) return false
  try {
    await jwtVerify(token, key, { algorithms: ['HS256'] })
    return true
  } catch {
    return false
  }
}

export const requireAdmin = async () => {
  const valid = await verifySession()
  if (!valid) redirect('/admin/login')
}
