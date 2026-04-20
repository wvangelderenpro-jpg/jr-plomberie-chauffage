'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { CheckCircle2, Phone } from 'lucide-react'

const engagements = [
  'Ponctualité et respect de votre domicile',
  'Transparence totale sur les tarifs',
  'Travail propre, soigné et durable',
  'Un seul interlocuteur de A à Z',
  'Matériaux sélectionnés pour leur qualité',
  'Satisfaction garantie ou je reviens',
]

export default function About() {
  return (
    <section id="artisan" className="bg-white py-24 lg:py-32 overflow-hidden">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* ════════════════════════════════════════════
              Photo — traitement premium
          ════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center lg:justify-start"
          >
            {/* Fond coloré derrière */}
            <div className="absolute inset-0 bg-gradient-to-br from-gold-50 via-gray-50 to-navy-50/30 rounded-3xl scale-95 translate-x-2 translate-y-2" />

            {/* Conteneur photo */}
            <div className="relative w-full max-w-sm mx-auto lg:mx-0">
              {/* Coins déco */}
              <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-gold-400/60 rounded-tl-2xl pointer-events-none z-10" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-gold-400/60 rounded-br-2xl pointer-events-none z-10" />

              {/* Photo */}
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(10,22,40,0.18)]">
                <Image
                  src="/image/JR plomberie/Photo Joss Plomberie.png"
                  alt="Josselin Rioul, artisan plombier chauffagiste JR Plomberie Chauffage"
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 1024px) 100vw, 400px"
                />
                {/* Overlay subtil en bas */}
                <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-navy-950/40 to-transparent" />
              </div>

              {/* Badge expérience flottant */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="absolute -right-4 md:-right-8 top-1/3 bg-navy-900 border border-gold-500/20 rounded-2xl shadow-xl px-5 py-4 text-center"
              >
                <p className="font-playfair text-3xl font-bold text-gold-400 leading-none">5★</p>
                <p className="font-inter text-xs text-gray-400 mt-1 whitespace-nowrap">Note Google</p>
              </motion.div>
            </div>
          </motion.div>

          {/* ════════════════════════════════════════════
              Texte
          ════════════════════════════════════════════ */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="section-label text-gold-600">Votre artisan de confiance</span>

            <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-navy-900 leading-tight mb-5">
              Josselin Rioul,
              <span className="block text-gold-500">artisan passionné.</span>
            </h2>

            {/* Ligne gold */}
            <div className="w-12 h-[2px] bg-gold-400 rounded-full mb-8" />

            <p className="font-inter text-gray-600 leading-relaxed mb-5 text-[1.05rem]">
              Artisan plombier chauffagiste indépendant, je mets mon expertise au service
              des particuliers depuis mes débuts dans le métier. Chaque intervention est
              pour moi une occasion de vous apporter une solution fiable, propre et durable.
            </p>
            <p className="font-inter text-gray-600 leading-relaxed mb-8">
              Je crois profondément que la confiance se construit à travers la
              transparence et la qualité du travail. C'est pourquoi je vous remets
              systématiquement un devis clair avant toute intervention, sans frais
              cachés, sans mauvaise surprise.
            </p>

            {/* Engagements */}
            <ul className="space-y-3 mb-10" aria-label="Mes engagements">
              {engagements.map((item, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.15 + i * 0.07 }}
                  className="flex items-start gap-3 font-inter text-gray-700 text-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-gold-500 flex-shrink-0 mt-[1px]" aria-hidden="true" />
                  {item}
                </motion.li>
              ))}
            </ul>

            {/* Signature */}
            <div className="flex items-center gap-4 pt-6 border-t border-gray-100">
              <div className="w-11 h-11 rounded-xl bg-navy-900 flex items-center justify-center shadow-md flex-shrink-0">
                <span className="font-playfair font-bold text-gold-400 text-base">JR</span>
              </div>
              <div className="flex-1">
                <p className="font-playfair text-navy-900 font-semibold">Josselin Rioul</p>
                <p className="font-inter text-xs text-gray-500">Plombier Chauffagiste · JR Plomberie Chauffage</p>
              </div>
              <a
                href="tel:0684147991"
                aria-label="Appeler Josselin"
                className="flex items-center gap-2 bg-gold-50 hover:bg-gold-100 text-gold-700 font-inter font-semibold text-sm px-4 py-2.5 rounded-xl transition-colors duration-200"
              >
                <Phone className="w-4 h-4" />
                Appeler
              </a>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
