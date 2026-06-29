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
      desc: "FabLab équipé — imprimante 3D, découpe vinyle, fraiseuse numérique. Prototypez vos idées et expérimentez avec de vraies machines.",
    },
    {
      n: "03",
      title: "Se connecter",
      desc: "Espaces de coworking, salles de réunion, communauté locale. Travaillez autrement et rencontrez d'autres acteurs du territoire.",
    },
  ];

  return (
    <main>
      {/* Nav */}
      <nav className="fixed top-0 w-full z-50 bg-[#0F0F0F] px-6 md:px-12 py-4 flex items-center justify-between">
        <span className="text-white font-black tracking-tight">La Cocotte</span>
        <a
          href="#contact"
          className="text-[#C8FF4F] text-xs font-mono uppercase tracking-widest hover:text-white transition-colors"
        >
          Nous trouver
        </a>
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
                <p className="font-medium">Lundi – Samedi · 9h00 – 18h00</p>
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
      <section className="bg-[#C8FF4F] py-20 px-6 md:px-12">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-xs font-mono uppercase tracking-[0.3em] text-black/40 mb-4">
              Et aussi
            </p>
            <h2 className="text-4xl md:text-5xl font-black text-black leading-tight">
              La caravane numérique
            </h2>
          </div>
          <div>
            <p className="text-black/60 leading-relaxed mb-8 text-sm">
              On vient aussi à vous. Notre caravane itinérante parcourt les villages du Vermandois
              pour proposer des ateliers directement au plus près des habitants — sans déplacement,
              sans contrainte.
            </p>
            <a
              href="https://www.facebook.com/EnTerreConnectee/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border border-black text-black text-sm font-semibold px-6 py-3 rounded-full hover:bg-black hover:text-[#C8FF4F] transition-all"
            >
              Programme sur Facebook →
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
            <p className="text-white font-semibold mb-3">Suivre</p>
            <a
              href="https://www.facebook.com/EnTerreConnectee/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8FF4F] transition-colors block"
            >
              Facebook
            </a>
            <a
              href="https://x.com/enterreconnecte"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C8FF4F] transition-colors block"
            >
              X (Twitter)
            </a>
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
