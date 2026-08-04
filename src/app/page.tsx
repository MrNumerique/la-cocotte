import HeroParallax from './components/HeroParallax'

const Home = () => {
  const activites = [
    {
      n: "01",
      title: "Apprendre",
      desc: "Ateliers numériques, accompagnement aux démarches en ligne, initiation aux outils du quotidien. Nos animateurs vous guident à votre rythme, quel que soit votre niveau.",
    },
    {
      n: "02",
      title: "Créer",
      desc: "FabLab équipé — imprimante 3D, découpe vinyle, graveuse laser. Prototypez vos idées et expérimentez avec de vraies machines.",
    },
    {
      n: "03",
      title: "Se connecter",
      desc: "Un lieu de vie avant tout. Rencontrez des habitants, des porteurs de projets, des bénévoles. On a aussi une salle et un bureau à disposition, mais ce qui fait La Cocotte, c'est le lien entre les gens.",
    },
  ];

  return (
    <main>
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0F0F0F] px-6 md:px-12 py-4 flex items-center justify-between">
        <span className="text-white font-black tracking-tight">La Cocotte</span>
        <div className="flex items-center gap-6">
          <a
            href="/evenements"
            className="text-zinc-400 text-xs font-mono uppercase tracking-widest hover:text-white transition-colors"
          >
            Événements
          </a>
          <a
            href="#contact"
            className="text-[#C8FF4F] text-xs font-mono uppercase tracking-widest hover:text-white transition-colors"
          >
            Nous trouver
          </a>
        </div>
      </nav>

      <HeroParallax />

      {/* Activités */}
      <section id="activites" className="bg-[#F2F2EF] py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs text-zinc-400 font-mono uppercase tracking-[0.3em] mb-16">
            Ce qu'on fait
          </p>
          <div className="divide-y divide-zinc-200">
            {activites.map(({ n, title, desc }) => (
              <div key={n} className="py-10 flex gap-6 md:gap-12">
                <span className="text-xs font-mono text-zinc-400 pt-2 shrink-0 w-8">{n}</span>
                <div className="flex-1 grid md:grid-cols-2 gap-4 md:gap-16">
                  <h3 className="text-4xl md:text-5xl font-black text-zinc-900">{title}</h3>
                  <p className="text-zinc-500 leading-relaxed text-sm md:text-base">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Événements */}
      <section className="bg-[#0F0F0F] py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xs text-zinc-500 font-mono uppercase tracking-[0.3em] mb-3">Agenda</p>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Ce qui se passe<br />à La Cocotte
            </h2>
          </div>
          <a
            href="/evenements"
            className="shrink-0 px-8 py-4 bg-[#C8FF4F] text-[#0F0F0F] font-black rounded-full hover:bg-white transition-colors text-sm uppercase tracking-widest"
          >
            Voir les événements →
          </a>
        </div>
      </section>

      {/* Permanence numérique */}
      <section className="bg-[#F2F2EF] py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs text-zinc-400 font-mono uppercase tracking-[0.3em] mb-3">
              Chaque mercredi
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 leading-tight mb-6">
              Permanence<br />numérique
            </h2>
            <p className="text-zinc-500 leading-relaxed text-sm">
              Tu as une démarche en ligne à faire, un formulaire à remplir, un compte à créer ? Viens comme tu es — nos animateurs sont là pour t'accompagner, sans rendez-vous.
            </p>
          </div>
          <div className="flex flex-col gap-4">
            <div className="bg-[#0F0F0F] rounded-2xl px-8 py-6 flex items-center justify-between">
              <span className="text-zinc-400 text-xs font-mono uppercase tracking-widest">Mercredi</span>
              <span className="text-[#C8FF4F] font-black text-2xl">13h30 – 17h30</span>
            </div>
            <p className="text-xs text-zinc-400 font-mono text-center">Gratuit · Sans rendez-vous · Ouvert à tous</p>
          </div>
        </div>
      </section>

      {/* Le lieu */}
      <section id="lieu" className="bg-[#0F0F0F] py-24 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-[#C8FF4F] text-xs font-mono uppercase tracking-[0.3em] mb-8">
              Le lieu
            </p>
            <h2 className="text-4xl font-black text-white mb-6 leading-tight">
              Un espace ouvert<br />à tous
            </h2>
            <p className="text-zinc-400 leading-relaxed mb-4 text-sm">
              La Cocotte, c'est le tiers-lieu numérique du Pays du Vermandois. Porté par
              l'association AVES dans le cadre du projet{" "}
              <span className="text-white">En Terre Connectée</span>, cet espace accueille
              habitants, demandeurs d'emploi, entrepreneurs et curieux.
            </p>
            <p className="text-zinc-400 leading-relaxed text-sm">
              Quel que soit votre niveau, nos animateurs sont là pour vous accompagner.
            </p>
          </div>

          <div className="border border-zinc-800 rounded-xl p-8">
            <p className="text-[#C8FF4F] text-xs font-mono uppercase tracking-[0.3em] mb-8">
              Infos pratiques
            </p>
            <div className="space-y-6 text-white text-sm">
              <div>
                <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Adresse</p>
                <p className="font-medium leading-relaxed">
                  6 rue Marcellin Berthelot<br />02110 Bohain-en-Vermandois
                </p>
              </div>
              <div className="border-t border-zinc-800 pt-6">
                <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Horaires</p>
                <p className="font-medium">Lundi – Vendredi · 8h30 – 17h30</p>
              </div>
              <div className="border-t border-zinc-800 pt-6">
                <p className="text-zinc-500 text-xs uppercase tracking-wider mb-2">Contact</p>
                <p className="font-medium">contact@aves-vermandois.fr</p>
                <p className="text-zinc-400">03 23 07 26 67</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Caravane */}
      <section className="bg-[#F2F2EF] py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-zinc-400 mb-4">
              Et aussi
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-zinc-900 leading-tight">
              La caravane numérique
            </h2>
          </div>
          <div>
            <p className="text-zinc-500 leading-relaxed mb-8 text-sm">
              On vient aussi à vous. Notre caravane itinérante parcourt les villages du Vermandois
              pour proposer des ateliers directement au plus près des habitants — sans déplacement,
              sans contrainte.
            </p>
            <a
              href="/evenements"
              className="inline-flex items-center gap-2 border border-zinc-900 text-zinc-900 text-sm font-semibold px-6 py-3 rounded-full hover:bg-[#0F0F0F] hover:text-[#C8FF4F] transition-all"
            >
              Voir le planning →
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#0F0F0F] border-t border-zinc-800 py-14 px-6 md:px-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10 text-sm text-zinc-500">
          <div>
            <p className="text-white font-black text-base mb-3">La Cocotte</p>
            <p>6 rue Marcellin Berthelot</p>
            <p>02110 Bohain-en-Vermandois</p>
            <p className="mt-2">03 23 07 26 67</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-3">En Terre Connectée</p>
            <p>Porté par l'association AVES</p>
            <p>Vermandois Emploi Solidarités</p>
          </div>
          <div>
            <p className="text-white font-semibold mb-4">Suivre</p>
            <div className="flex items-center gap-4">
              <a href="https://www.facebook.com/EnTerreConnectee/" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#C8FF4F] transition-colors" aria-label="Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#C8FF4F] transition-colors" aria-label="Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#C8FF4F] transition-colors" aria-label="TikTok">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
                </svg>
              </a>
              <a href="#" target="_blank" rel="noopener noreferrer" className="text-zinc-500 hover:text-[#C8FF4F] transition-colors" aria-label="LinkedIn">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
              </a>
            </div>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-zinc-800 text-zinc-700 text-xs">
          © 2026 La Cocotte · Bohain-en-Vermandois · Hauts-de-France
        </div>
      </footer>
    </main>
  );
};

export default Home;
