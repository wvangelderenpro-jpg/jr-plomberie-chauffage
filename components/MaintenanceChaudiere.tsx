'use client'

import { motion } from 'framer-motion'
import { Scale, Zap, ShieldCheck, Phone } from 'lucide-react'

const arguments_ = [
  {
    icon:  Scale,
    title: 'Obligation légale',
    desc:  "En France, l'entretien annuel de votre chaudière à gaz ou fioul est obligatoire (décret du 9 mars 2009). En cas de sinistre, votre assurance peut refuser d'intervenir sans attestation d'entretien.",
  },
  {
    icon:  Zap,
    title: 'Économies garanties',
    desc:  "Une chaudière bien entretenue consomme jusqu'à 15% d'énergie en moins. L'entretien s'autofinance souvent dès la première facture de gaz.",
  },
  {
    icon:  ShieldCheck,
    title: 'Sécurité de votre foyer',
    desc:  "L'entretien permet de détecter les fuites de gaz, les risques d'intoxication au monoxyde de carbone, et d'éviter les pannes en plein hiver.",
  },
]

export default function MaintenanceChaudiere() {
  return (
    <section className="relative bg-navy-950 py-20 lg:py-28 overflow-hidden" aria-label="Entretien annuel de chaudière">

      {/* ── Décors ──────────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_20%_50%,rgba(201,160,67,0.06)_0%,transparent_60%)]" />
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* ── Gauche : texte ──────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Tag */}
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400" aria-hidden="true" />
              <span className="font-inter text-gold-400 text-xs font-medium tracking-wider uppercase">
                Obligation légale en France
              </span>
            </div>

            <h2 className="font-playfair text-3xl lg:text-4xl font-bold text-white leading-tight mb-5">
              Entretien annuel
              <span className="block text-gold-400">de votre chaudière</span>
            </h2>

            <div className="w-10 h-px bg-gold-400/50 mb-6" aria-hidden="true" />

            <p className="font-inter text-gray-400 leading-relaxed mb-8 text-base">
              Vous ne savez pas depuis combien de temps votre chaudière n&apos;a pas été vérifiée ?
              Je me déplace chez vous pour réaliser l&apos;entretien réglementaire, vous remettre
              l&apos;attestation officielle et m&apos;assurer que votre installation fonctionne
              en toute sécurité.
            </p>

            <a
              href="tel:0684147991"
              className="btn-gold px-7 py-3.5 text-base group"
              aria-label="Appeler pour planifier l'entretien de ma chaudière"
            >
              <Phone className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" aria-hidden="true" />
              Planifier mon entretien
            </a>
          </motion.div>

          {/* ── Droite : 3 arguments ─────────────────────── */}
          <div className="flex flex-col gap-4">
            {arguments_.map((arg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-start gap-5 card-dark p-5 group"
              >
                {/* Icône */}
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-gold-500/10 flex items-center justify-center group-hover:bg-gold-500/15 transition-colors">
                  <arg.icon className="w-5 h-5 text-gold-400" aria-hidden="true" />
                </div>
                {/* Texte */}
                <div>
                  <h3 className="font-playfair text-base font-semibold text-white mb-1.5">{arg.title}</h3>
                  <p className="font-inter text-xs text-gray-500 leading-relaxed">{arg.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
