'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { Phone, Mail, Star, Shield, Clock, ChevronDown } from 'lucide-react'

/* Variants d'animation réutilisables */
const fadeUp = (delay = 0) => ({
  initial:   { opacity: 0, y: 30 },
  animate:   { opacity: 1, y: 0  },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

export default function Hero() {
  return (
    <section
      className="relative min-h-screen bg-navy-950 overflow-hidden flex items-center"
      aria-label="Section principale"
    >
      {/* ── Décors de fond ──────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Dégradé radial or au centre */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_60%_40%,rgba(201,160,67,0.06)_0%,transparent_60%)]" />
        {/* Ligne verticale or gauche */}
        <div className="absolute left-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-gold-500/20 to-transparent" />
        {/* Motif géométrique subtil */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='80' height='80' viewBox='0 0 80 80' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23C9A043' fill-opacity='1' fill-rule='evenodd'%3E%3Ccircle cx='40' cy='40' r='1.5'/%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 py-28 lg:py-0">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center min-h-screen lg:min-h-0 lg:py-28">

          {/* ════════════════════════════════════════════
              GAUCHE — Contenu
          ════════════════════════════════════════════ */}
          <div className="order-2 lg:order-1">

            {/* Badge disponibilité */}
            <motion.div {...fadeUp(0.1)} className="inline-flex items-center gap-2.5 bg-gold-500/10 border border-gold-500/25 rounded-full px-4 py-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="font-inter text-gold-300 text-sm font-medium tracking-wide">
                Artisan qualifié · Disponible 6j/7
              </span>
            </motion.div>
            {/* Badge zone d'intervention */}
            <motion.div {...fadeUp(0.15)} className="inline-flex items-center gap-2 mb-8 ml-1">
              <span className="font-inter text-gray-500 text-xs tracking-wide">
                Yvelines (78) · Eure (27)
              </span>
            </motion.div>

            {/* H1 principal */}
            <motion.h1
              {...fadeUp(0.2)}
              className="font-playfair font-bold text-white leading-[1.08] mb-6"
            >
              <span className="block text-5xl md:text-6xl lg:text-[4.25rem]">Votre plombier</span>
              <span className="block text-5xl md:text-6xl lg:text-[4.25rem] text-gold-shimmer text-gold-400">de confiance,</span>
              <span className="block text-4xl md:text-5xl lg:text-[3.5rem] text-white/80 mt-1">à vos côtés.</span>
            </motion.h1>

            {/* Sous-titre */}
            <motion.p
              {...fadeUp(0.32)}
              className="font-inter text-lg text-gray-400 leading-relaxed mb-10 max-w-lg"
            >
              Intervention rapide, travail soigné, devis transparent.{' '}
              <strong className="text-gray-200 font-semibold">Josselin Rioul</strong>, artisan
              plombier chauffagiste indépendant, intervient chez vous avec sérieux et honnêteté.
            </motion.p>

            {/* CTA */}
            <motion.div {...fadeUp(0.44)} className="flex flex-col sm:flex-row gap-4 mb-12">
              <a
                href="tel:0684147991"
                aria-label="Appeler Josselin Rioul — 06 84 14 79 91"
                className="btn-gold text-lg px-8 py-4 group"
              >
                <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
                06 84 14 79 91
              </a>
              <a
                href="mailto:jr.plombier.chauffagiste@gmail.com"
                aria-label="Envoyer un email à JR Plomberie Chauffage"
                className="btn-ghost text-lg px-8 py-4"
              >
                <Mail className="w-5 h-5" />
                Envoyer un message
              </a>
            </motion.div>

            {/* Preuves sociales inline */}
            <motion.div
              {...fadeUp(0.55)}
              className="flex flex-wrap items-center gap-x-6 gap-y-3 font-inter text-sm text-gray-500"
            >
              <div className="flex items-center gap-2">
                <span className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" />
                  ))}
                </span>
                <span className="text-white font-semibold">5,0</span>
                <span>/ 7 avis Google</span>
              </div>
              <span className="hidden sm:block text-white/10">|</span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-gold-400" />
                <span>Intervention rapide</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Shield className="w-4 h-4 text-gold-400" />
                <span>Devis gratuit</span>
              </div>
            </motion.div>
          </div>

          {/* ════════════════════════════════════════════
              DROITE — Photo Josselin
          ════════════════════════════════════════════ */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, x: 40, scale: 0.96 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              {/* Coins décoratifs gold */}
              <div className="absolute -top-5 -right-5 w-20 h-20 border-t-2 border-r-2 border-gold-500/40 rounded-tr-3xl pointer-events-none" />
              <div className="absolute -bottom-5 -left-5 w-20 h-20 border-b-2 border-l-2 border-gold-500/40 rounded-bl-3xl pointer-events-none" />
              {/* Halo subtil */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-gold-500/10 to-transparent scale-110 blur-2xl pointer-events-none" />

              {/* Conteneur photo principal */}
              <div className="relative w-72 h-[26rem] md:w-80 md:h-[30rem] lg:w-[22rem] lg:h-[34rem] rounded-2xl overflow-hidden shadow-dark-xl border border-white/5">
                <Image
                  src="/image/JR plomberie/Photo Joss Plomberie.png"
                  alt="Josselin Rioul — Artisan plombier chauffagiste JR Plomberie Chauffage"
                  fill
                  className="object-cover object-top"
                  priority
                  sizes="(max-width: 768px) 288px, (max-width: 1024px) 320px, 352px"
                />
                {/* Dégradé bas avec nom */}
                <div className="absolute bottom-0 left-0 right-0 pt-20 pb-6 px-6 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent">
                  <p className="font-playfair text-xl font-semibold text-white">Josselin Rioul</p>
                  <p className="font-inter text-sm text-gold-400 tracking-[0.12em] uppercase mt-0.5">
                    Plombier Chauffagiste
                  </p>
                </div>
              </div>

              {/* Floating card — Note Google */}
              <motion.div
                animate={{ y: [0, -7, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-6 md:-right-10 top-10 bg-white rounded-2xl shadow-xl px-4 py-3.5 min-w-[130px]"
                aria-hidden="true"
              >
                <div className="flex gap-0.5 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-gold-500 text-gold-500" />
                  ))}
                </div>
                <p className="font-playfair text-2xl font-bold text-navy-900 leading-none">5,0</p>
                <p className="font-inter text-xs text-gray-400 mt-1">7 avis Google</p>
              </motion.div>

              {/* Floating card — Disponibilité */}
              <motion.div
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -left-6 md:-left-10 bottom-28 bg-navy-800 border border-gold-500/20 rounded-2xl shadow-xl px-4 py-3.5"
                aria-hidden="true"
              >
                <div className="flex items-center gap-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse flex-shrink-0" />
                  <div>
                    <p className="font-inter text-[11px] text-gray-400 uppercase tracking-wider">Disponible</p>
                    <p className="font-inter text-sm font-semibold text-white">Lun. au Sam.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* ── Scroll indicator ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30 pointer-events-none"
        aria-hidden="true"
      >
        <span className="font-inter text-[10px] tracking-[0.25em] uppercase">Découvrir</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
