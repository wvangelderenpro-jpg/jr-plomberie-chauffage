'use client'

import { motion } from 'framer-motion'
import {
  Wrench,
  Settings2,
  Scan,
  Pipette,
  ShowerHead,
  Bath,
  Thermometer,
  Flame,
} from 'lucide-react'

/* ── Données services ────────────────────────────────── */
const plomberie = [
  {
    icon:  Wrench,
    title: 'Pose de robinets',
    desc:  'Installation et remplacement de robinetterie, mitigeurs thermostatiques et mélangeurs. Du matériel sélectionné pour durer.',
  },
  {
    icon:  Settings2,
    title: 'Réparation de robinetterie',
    desc:  'Joint défectueux, fuite au niveau du robinet, cartouche usée ? Je diagnostique et règle le problème rapidement.',
  },
  {
    icon:  Scan,
    title: 'Détection de fuites',
    desc:  'Localisation précise de la fuite, sans casse inutile. Intervention propre et ciblée pour limiter les dégâts.',
  },
  {
    icon:  Pipette,
    title: 'Réparation de tuyaux',
    desc:  'Canalisation percée, fissurée ou corrodée ? Je répare ou remplace le tronçon endommagé avec des matériaux professionnels.',
  },
  {
    icon:  ShowerHead,
    title: 'Pose de douches',
    desc:  'Installation complète : bac à douche, paroi, robinetterie. Je vous conseille sur les meilleures options selon votre salle de bain.',
  },
  {
    icon:  Bath,
    title: 'Pose et réparation de toilettes',
    desc:  "Pose de WC suspendu ou au sol, remplacement de mécanisme, réparation de chasse d'eau. Résultat soigné, garanti.",
  },
]

const chauffage = [
  {
    icon:  Thermometer,
    title: 'Pose de chauffe-eau',
    desc:  'Installation de chauffe-eau électrique, thermodynamique ou instantané. Choix du bon modèle et mise en service incluse.',
  },
  {
    icon:  Flame,
    title: 'Chauffagiste',
    desc:  'Entretien, dépannage et optimisation de vos systèmes de chauffage. Intervention soigneuse pour un confort thermique durable.',
  },
]

/* ── Composant carte service ─────────────────────────── */
function ServiceCard({
  icon: Icon,
  title,
  desc,
  index,
}: {
  icon:  React.ElementType
  title: string
  desc:  string
  index: number
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="relative group card-light p-6 cursor-default"
    >
      {/* Icône */}
      <div className="inline-flex items-center justify-center w-12 h-12 bg-gold-50 rounded-xl mb-5 group-hover:bg-gold-100 transition-colors duration-300">
        <Icon className="w-5 h-5 text-gold-600" aria-hidden="true" />
      </div>

      {/* Titre */}
      <h3 className="font-playfair text-[1.05rem] font-semibold text-navy-900 mb-2 leading-snug">
        {title}
      </h3>

      {/* Description */}
      <p className="font-inter text-sm text-gray-500 leading-relaxed">{desc}</p>

      {/* Ligne gold sur hover */}
      <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-gold-400 to-gold-300 rounded-full scale-x-0 group-hover:scale-x-100 transition-transform duration-350 origin-left" />
    </motion.article>
  )
}

/* ── Section principale ──────────────────────────────── */
export default function Services() {
  return (
    <section id="services" className="bg-gray-50 py-24 lg:py-32">
      <div className="container mx-auto px-6 lg:px-12">

        {/* ── En-tête ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="section-label text-gold-600">Ce que je fais pour vous</span>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-navy-900 mb-5 leading-tight">
            Mes prestations
          </h2>
          <p className="font-inter text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
            Du dépannage d'urgence à l'installation complète, j'interviens sur l'ensemble
            de vos besoins en plomberie et chauffage, avec soin, rapidité et transparence.
          </p>
        </motion.div>

        {/* ── Plomberie ───────────────────────────────── */}
        <div className="mb-14">
          <div className="flex items-center gap-3 mb-7">
            <div className="w-8 h-px bg-gold-400" aria-hidden="true" />
            <h3 className="section-label text-gold-600 mb-0">Plomberie</h3>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {plomberie.map((s, i) => (
              <ServiceCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>

        {/* ── Chauffage ───────────────────────────────── */}
        <div>
          <div className="flex items-center gap-3 mb-7">
            <div className="w-8 h-px bg-gold-400" aria-hidden="true" />
            <h3 className="section-label text-gold-600 mb-0">Chauffage</h3>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 lg:max-w-2xl">
            {chauffage.map((s, i) => (
              <ServiceCard key={s.title} {...s} index={i} />
            ))}
          </div>
        </div>

        {/* ── CTA interne ─────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="font-inter text-gray-500 mb-5">
            Un besoin non listé ? Contactez-moi, j'étudie chaque demande.
          </p>
          <a
            href="tel:0684147991"
            className="btn-gold px-8 py-3.5 text-base"
          >
            Appeler maintenant
          </a>
        </motion.div>

      </div>
    </section>
  )
}
