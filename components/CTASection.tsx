'use client'

import { motion } from 'framer-motion'
import { Phone, Mail, Clock, ArrowRight } from 'lucide-react'

export default function CTASection() {
  return (
    <section
      className="relative bg-navy-950 py-24 lg:py-36 overflow-hidden"
      aria-label="Appel à l'action — Contactez-nous"
    >
      {/* ── Décors ──────────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        {/* Halo central */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_50%,rgba(201,160,67,0.07)_0%,transparent_65%)]" />
        {/* Lignes dorées top/bottom */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        {/* Cercles décoratifs */}
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full border border-gold-500/[0.07]" />
        <div className="absolute -bottom-32 -right-32 w-[500px] h-[500px] rounded-full border border-gold-500/[0.05]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full border border-gold-500/[0.03]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12 text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Label */}
          <span className="section-label text-gold-400">
            Besoin d'un plombier maintenant ?
          </span>

          {/* Titre */}
          <h2 className="font-playfair font-bold text-white leading-[1.08] mb-6">
            <span className="block text-4xl md:text-5xl lg:text-6xl">N'attendez pas.</span>
            <span className="block text-4xl md:text-5xl lg:text-6xl text-gold-400 mt-1">
              Appelez maintenant.
            </span>
          </h2>

          {/* Sous-titre */}
          <p className="font-inter text-lg text-gray-400 mb-12 max-w-lg mx-auto leading-relaxed">
            Un problème de plomberie ne s'améliore jamais tout seul.
            Contactez-moi dès aujourd'hui pour une intervention rapide,
            propre et efficace.
          </p>

          {/* CTA principal — téléphone */}
          <a
            href="tel:0684147991"
            aria-label="Appeler JR Plomberie Chauffage au 06 84 14 79 91"
            className="group inline-flex items-center gap-4 bg-gold-500 hover:bg-gold-400 text-navy-900 font-inter font-bold px-10 py-5 rounded-2xl text-xl transition-all duration-300 hover:shadow-gold-glow-lg hover:scale-[1.04] active:scale-[0.98] mb-8"
          >
            <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
            06 84 14 79 91
            <ArrowRight className="w-5 h-5 opacity-60 group-hover:translate-x-1 transition-transform duration-300" aria-hidden="true" />
          </a>

          {/* Divider */}
          <div className="flex items-center justify-center gap-4 mb-8" aria-hidden="true">
            <div className="w-16 h-px bg-white/10" />
            <span className="font-inter text-xs text-gray-600 uppercase tracking-widest">ou par email</span>
            <div className="w-16 h-px bg-white/10" />
          </div>

          {/* Email */}
          <a
            href="mailto:jr.plombier.chauffagiste@gmail.com"
            aria-label="Envoyer un email à JR Plomberie Chauffage"
            className="inline-flex items-center gap-3 font-inter text-gray-400 hover:text-white transition-colors duration-200 text-base group"
          >
            <Mail className="w-5 h-5 text-gold-400 group-hover:scale-110 transition-transform" aria-hidden="true" />
            jr.plombier.chauffagiste@gmail.com
          </a>

          {/* Disponibilité */}
          <div className="flex items-center justify-center gap-2.5 mt-10 font-inter text-sm text-gray-600">
            <Clock className="w-4 h-4 text-gold-500/60" aria-hidden="true" />
            <span>Disponible du lundi au samedi · Devis gratuit · Réponse rapide</span>
          </div>

        </motion.div>
      </div>
    </section>
  )
}
