'use client'
import { useActionState } from 'react'
import { loginAction } from './actions'

const LoginPage = () => {
  const [state, action, pending] = useActionState(loginAction, undefined)

  return (
    <main className="min-h-screen bg-[#0F0F0F] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <p className="text-[#C8FF4F] text-xs font-mono uppercase tracking-[0.3em] mb-6">
          Back office
        </p>
        <h1 className="text-white text-2xl font-black mb-8">La Cocotte</h1>

        <form action={action} className="space-y-4">
          <div>
            <label className="block text-zinc-400 text-xs uppercase tracking-wider mb-2">
              Mot de passe
            </label>
            <input
              type="password"
              name="password"
              required
              autoFocus
              className="w-full bg-zinc-900 border border-zinc-700 text-white px-4 py-3 rounded-lg text-sm focus:outline-none focus:border-[#C8FF4F] transition-colors"
            />
          </div>

          {state?.error && (
            <p className="text-red-400 text-xs">{state.error}</p>
          )}

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-[#C8FF4F] text-black font-bold text-sm py-3 rounded-lg hover:bg-white transition-colors disabled:opacity-50"
          >
            {pending ? 'Connexion…' : 'Se connecter'}
          </button>
        </form>
      </div>
    </main>
  )
}

export default LoginPage
