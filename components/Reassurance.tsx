'use client'

import { motion } from 'framer-motion'
import { Star, Zap, BadgeCheck, Handshake, Shield } from 'lucide-react'

/* ── Marquee items (dupliqués pour boucle continue) ── */
const marqueeItems = [
  'Intervention rapide',
  'Devis gratuit',
  'Artisan certifié',
  '5 étoiles Google',
  'Travail soigné',
  'Honnêteté garantie',
  'Résultat durable',
  'Disponible 6j/7',
  'Yvelines (78) · Eure (27)',
]

/* ── Trust cards ─────────────────────────────────────── */
const trustCards = [
  {
    icon:     Star,
    value:    '5,0 / 5',
    label:    'Note Google',
    sub:      '7 avis vérifiés',
    color:    'text-gold-400',
    iconBg:   'bg-gold-500/10',
  },
  {
    icon:     Zap,
    value:    'Réactif',
    label:    'Intervention rapide',
    sub:      'Dépannage prioritaire',
    color:    'text-sky-400',
    iconBg:   'bg-sky-500/10',
  },
  {
    icon:     BadgeCheck,
    value:    'Certifié',
    label:    'Artisan qualifié',
    sub:      'Savoir-faire professionnel',
    color:    'text-emerald-400',
    iconBg:   'bg-emerald-500/10',
  },
  {
    icon:     Handshake,
    value:    'Honnête',
    label:    'Devis transparent',
    sub:      'Sans mauvaise surprise',
    color:    'text-gold-300',
    iconBg:   'bg-gold-500/10',
  },
  {
    icon:     Shield,
    value:    'Garanti',
    label:    'Travail durable',
    sub:      'Qualité professionnelle',
    color:    'text-purple-400',
    iconBg:   'bg-purple-500/10',
  },
]

export default function Reassurance() {
  const allItems = [...marqueeItems, ...marqueeItems] // double pour loop infini

  return (
    <section className="bg-navy-950 py-16 border-t border-white/[0.04]" aria-label="Nos engagements">

      {/* ── Bandeau défilant ─────────────────────────────── */}
      <div className="overflow-hidden border-y border-gold-500/10 bg-navy-900/60 py-3.5 mb-16">
        <div className="marquee-track" aria-hidden="true">
          {allItems.map((item, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-3 font-inter text-[11px] text-gray-500 tracking-[0.18em] uppercase px-8"
            >
              <span className="text-gold-500 text-base leading-none">✦</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* ── Trust cards grid ─────────────────────────────── */}
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 lg:gap-5">
          {trustCards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="flex flex-col items-center text-center card-dark p-6 group"
            >
              {/* Icône */}
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-xl ${card.iconBg} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <card.icon className={`w-6 h-6 ${card.color}`} />
              </div>

              {/* Value */}
              <p className="font-playfair text-lg font-semibold text-white mb-0.5 leading-tight">
                {card.value}
              </p>
              {/* Label */}
              <p className="font-inter text-xs text-gray-400 font-medium mb-0.5">{card.label}</p>
              {/* Sub */}
              <p className="font-inter text-[11px] text-gray-600">{card.sub}</p>

              {/* Gold line bottom on hover */}
              <div className={`mt-4 w-0 group-hover:w-8 h-px ${card.color.replace('text-', 'bg-')} transition-all duration-400`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
