import { readEvents, type Event } from '@/app/lib/events'

const MONTHS = ['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre']

const formatDate = (iso: string) => {
  const [y, m, d] = iso.split('-').map(Number)
  return { day: d, month: MONTHS[m - 1], year: y }
}

const EventCard = ({ event }: { event: Event }) => {
  const { day, month, year } = formatDate(event.date)

  return (
    <article className="py-8 border-b border-zinc-200 last:border-0">
      <div className="flex gap-6 md:gap-10">
        {/* Date bloc */}
        <div className="shrink-0 w-16 text-center">
          <p className="text-3xl font-black text-zinc-900 leading-none">{day}</p>
          <p className="text-xs font-mono uppercase text-zinc-400 mt-1">{month}</p>
          <p className="text-xs text-zinc-300 mt-0.5">{year}</p>
        </div>

        {/* Contenu */}
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-baseline gap-3 mb-2">
            <h2 className="text-lg font-black text-zinc-900">{event.title}</h2>
            {event.time && (
              <span className="text-xs font-mono text-[#0F0F0F] bg-[#C8FF4F] px-2 py-0.5 rounded-full shrink-0">
                {event.time}
              </span>
            )}
          </div>
          {event.location && (
            <p className="text-xs text-zinc-400 font-mono uppercase tracking-wider mb-2">
              {event.location}
            </p>
          )}
          {event.description && (
            <p className="text-sm text-zinc-500 leading-relaxed">{event.description}</p>
          )}
        </div>

        {/* Image */}
        {event.image && (
          <img
            src={event.image}
            alt={event.title}
            className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl shrink-0 self-start"
          />
        )}
      </div>
    </article>
  )
}

const EvenementsPage = async () => {
  const today = new Date().toISOString().slice(0, 10)
  const events = (await readEvents())
    .filter((e) => e.date >= today)
    .sort((a, b) => a.date.localeCompare(b.date))

  return (
    <main>
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0F0F0F] px-6 md:px-12 py-4 flex items-center justify-between">
        <a href="/" className="text-white font-black tracking-tight">La Cocotte</a>
        <a
          href="#"
          className="text-[#C8FF4F] text-xs font-mono uppercase tracking-widest hover:text-white transition-colors"
        >
          Nous trouver
        </a>
      </nav>

      <div className="pt-24 min-h-screen bg-[#F2F2EF]">
        <div className="max-w-3xl mx-auto px-6 md:px-12 py-16">
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-[0.3em] mb-4">
            Agenda
          </p>
          <h1 className="text-5xl md:text-6xl font-black text-zinc-900 mb-16 leading-none">
            Événements
          </h1>

          {events.length === 0 ? (
            <p className="text-zinc-400 text-sm">Aucun événement à venir pour le moment.</p>
          ) : (
            <div>
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer minimal */}
      <footer className="bg-[#0F0F0F] py-10 px-6 md:px-12 text-zinc-600 text-xs">
        <div className="max-w-3xl mx-auto flex justify-between">
          <span>La Cocotte · Bohain-en-Vermandois</span>
          <a href="/" className="hover:text-zinc-400 transition-colors">← Retour au site</a>
        </div>
      </footer>
    </main>
  )
}

export default EvenementsPage
