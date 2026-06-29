'use client'

import { useEffect, useRef } from 'react'

const HeroParallax = () => {
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!bgRef.current) return
      bgRef.current.style.transform = `translateY(${window.scrollY * 0.4}px)`
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0F0F0F] flex flex-col justify-end px-6 md:px-12 pt-24 pb-14">
      {/* Couche parallax — remplacer le div intérieur par une <Image> quand la photo sera prête */}
      <div
        ref={bgRef}
        className="absolute inset-x-0 -top-[30%] bottom-0"
        style={{ willChange: 'transform' }}
        aria-hidden
      >
        <div className="w-full h-[130%] bg-zinc-800 flex items-center justify-center">
          <span className="text-zinc-600 text-xs font-mono uppercase tracking-[0.2em] border border-zinc-700 px-4 py-2 rounded">
            Photo à venir
          </span>
        </div>
      </div>

      {/* Gradient pour lisibilité du texte en bas */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#0F0F0F] via-[#0F0F0F]/70 to-transparent"
        aria-hidden
      />

      {/* Contenu */}
      <div className="relative z-10">
        <p className="text-[#C8FF4F] text-xs font-mono uppercase tracking-[0.3em] mb-8">
          Tiers-lieu numérique · Bohain-en-Vermandois
        </p>
        <h1 className="text-[clamp(4.5rem,13vw,13rem)] font-black text-white leading-none tracking-tight mb-10">
          La<br />Cocotte
        </h1>
        <div className="flex flex-col sm:flex-row gap-6 sm:items-center border-t border-zinc-800 pt-8">
          <p className="text-zinc-400 max-w-sm text-sm leading-relaxed">
            Un espace pour apprendre, créer et se connecter — ouvert à tous, au cœur du Vermandois.
          </p>
          <a
            href="#activites"
            className="shrink-0 px-6 py-3 bg-[#C8FF4F] text-black font-bold text-sm rounded-full hover:bg-white transition-colors"
          >
            Découvrir →
          </a>
        </div>
      </div>
    </section>
  )
}

export default HeroParallax
