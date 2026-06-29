'use server'
import { createSession } from '@/app/lib/session'
import { redirect } from 'next/navigation'

export const loginAction = async (_: unknown, formData: FormData) => {
  const password = formData.get('password')?.toString() ?? ''

  if (password !== process.env.ADMIN_SECRET) {
    return { error: 'Mot de passe incorrect.' }
  }

  await createSession()
  redirect('/admin')
}
