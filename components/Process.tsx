'use client'

import { motion } from 'framer-motion'
import { Phone, ClipboardList, Wrench, ThumbsUp } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon:   Phone,
    title:  'Prise de contact',
    desc:   'Appelez-moi ou envoyez un message. Je réponds rapidement, vous pose quelques questions et établis un premier diagnostic par téléphone.',
    color:  'from-gold-500 to-gold-400',
  },
  {
    number: '02',
    icon:   ClipboardList,
    title:  'Devis clair',
    desc:   'Avant toute intervention, je vous remets un devis transparent, détaillé et sans surprise. Vous décidez en toute confiance.',
    color:  'from-sky-500 to-sky-400',
  },
  {
    number: '03',
    icon:   Wrench,
    title:  'Intervention',
    desc:   'J\'interviens dans les meilleurs délais avec le matériel adapté. Travail soigné, efficace, dans le respect de votre logement.',
    color:  'from-emerald-500 to-emerald-400',
  },
  {
    number: '04',
    icon:   ThumbsUp,
    title:  'Résultat durable',
    desc:   "Une fois terminé, je vérifie avec vous que tout est parfait. Qualité garantie, pour que vous n'ayez plus à y penser.",
    color:  'from-gold-500 to-gold-400',
  },
]

export default function Process() {
  return (
    <section className="bg-white py-24 lg:py-32" aria-label="Comment ça se passe">
      <div className="container mx-auto px-6 lg:px-12">

        {/* ── En-tête ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="section-label text-gold-600">Comment ça se passe</span>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-navy-900 mb-5 leading-tight">
            Simple, rapide, sans stress.
          </h2>
          <p className="font-inter text-gray-500 text-lg max-w-xl mx-auto">
            De votre premier appel au résultat final : un accompagnement
            clair, humain et efficace.
          </p>
        </motion.div>

        {/* ── Steps ──────────────────────────────────── */}
        <div className="relative">

          {/* Ligne de connexion horizontale (desktop) */}
          <div
            className="hidden lg:block absolute top-[3.25rem] left-[12%] right-[12%] h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent"
            aria-hidden="true"
          />

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.55, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative flex flex-col items-center text-center"
              >
                {/* Cercle d'étape */}
                <div className="relative mb-7">
                  {/* Fond du cercle */}
                  <div className="w-[6.5rem] h-[6.5rem] rounded-full bg-navy-900 flex items-center justify-center shadow-[0_10px_30px_rgba(10,22,40,0.2)]">
                    <step.icon className="w-8 h-8 text-gold-400" aria-hidden="true" />
                  </div>
                  {/* Numéro en badge */}
                  <div className={`absolute -top-1 -right-1 w-7 h-7 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-md`}>
                    <span className="font-inter text-[11px] font-bold text-navy-900 leading-none">{i + 1}</span>
                  </div>
                </div>

                {/* Titre */}
                <h3 className="font-playfair text-xl font-semibold text-navy-900 mb-3 leading-snug">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="font-inter text-sm text-gray-500 leading-relaxed max-w-[14rem]">
                  {step.desc}
                </p>

                {/* Numéro décoratif en fond */}
                <div
                  className="absolute top-6 left-1/2 -translate-x-1/2 font-playfair font-bold text-[7rem] text-gray-50 leading-none select-none pointer-events-none -z-10"
                  aria-hidden="true"
                >
                  {i + 1}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
