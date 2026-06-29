import { requireAdmin } from '@/app/lib/session'
import { readEvents } from '@/app/lib/events'
import { logoutAction } from './logout/actions'
import { deleteEventAction } from './actions'
import EventForm from './EventForm'

const MONTHS = ['jan','fév','mar','avr','mai','jun','jul','aoû','sep','oct','nov','déc']

const AdminPage = async () => {
  await requireAdmin()
  const events = (await readEvents()).sort((a, b) => a.date.localeCompare(b.date))

  return (
    <main className="min-h-screen bg-[#0F0F0F] px-6 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <p className="text-[#C8FF4F] text-xs font-mono uppercase tracking-[0.3em] mb-1">
              Back office
            </p>
            <h1 className="text-white text-2xl font-black">La Cocotte</h1>
          </div>
          <form action={logoutAction}>
            <button type="submit" className="text-zinc-500 text-xs hover:text-white transition-colors">
              Déconnexion
            </button>
          </form>
        </div>

        {/* Formulaire */}
        <section className="mb-12">
          <h2 className="text-white font-semibold text-sm mb-6 pb-3 border-b border-zinc-800">
            Nouvel événement
          </h2>
          <EventForm />
        </section>

        {/* Liste */}
        <section>
          <h2 className="text-white font-semibold text-sm mb-6 pb-3 border-b border-zinc-800">
            Événements ({events.length})
          </h2>

          {events.length === 0 ? (
            <p className="text-zinc-600 text-sm">Aucun événement enregistré.</p>
          ) : (
            <ul className="space-y-2">
              {events.map((e) => {
                const [y, m, d] = e.date.split('-').map(Number)
                return (
                  <li
                    key={e.id}
                    className="flex items-center gap-4 bg-zinc-900 rounded-lg px-4 py-3"
                  >
                    {e.image ? (
                      <img src={e.image} alt="" className="w-10 h-10 object-cover rounded shrink-0" />
                    ) : (
                      <div className="w-10 h-10 rounded bg-zinc-800 shrink-0" />
                    )}
                    <span className="text-zinc-500 font-mono text-xs w-16 shrink-0">
                      {d} {MONTHS[m - 1]} {y}
                    </span>
                    <span className="text-white text-sm flex-1 truncate">{e.title}</span>
                    {e.time && (
                      <span className="text-zinc-500 font-mono text-xs shrink-0">{e.time}</span>
                    )}
                    <form action={deleteEventAction}>
                      <input type="hidden" name="id" value={e.id} />
                      <button
                        type="submit"
                        className="text-zinc-600 hover:text-red-400 transition-colors text-xs"
                      >
                        Supprimer
                      </button>
                    </form>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

      </div>
    </main>
  )
}

export default AdminPage
