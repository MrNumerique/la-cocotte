'use server'
import { deleteSession } from '@/app/lib/session'
import { redirect } from 'next/navigation'

export const logoutAction = async () => {
  await deleteSession()
  redirect('/admin/login')
}
