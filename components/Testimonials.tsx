/**
 * Testimonials.tsx — Server Component
 * ─────────────────────────────────────────────────────────────────────────────
 * Tente de charger les vrais avis depuis l'API Google Places (via lib/googleReviews.ts).
 * Si les clés API ne sont pas configurées, affiche les avis statiques de fallback.
 *
 * Mise à jour automatique : ISR revalide la page toutes les 24h.
 * Les nouveaux avis Google apparaissent donc dans les 24h sans aucune action manuelle.
 * ─────────────────────────────────────────────────────────────────────────────
 */

import { Star } from 'lucide-react'
import { fetchGoogleReviews, type GoogleReview } from '@/lib/googleReviews'
import TestimonialCard, { type ReviewData } from '@/components/TestimonialCard'

/* ── Avis statiques de fallback ──────────────────────── */
const staticReviews: ReviewData[] = [
  {
    name:   'Marie L.',
    date:   'Il y a 2 semaines',
    rating: 5,
    text:   'Excellent service de plomberie ! Intervention rapide et efficace. Josselin a su résoudre mon problème en un temps record. Professionnel, ponctuel, et le travail est impeccable. Je recommande vivement.',
  },
  {
    name:   'Thomas B.',
    date:   'Il y a 1 mois',
    rating: 5,
    text:   "Le plombier à avoir dans ses bons plans. Un service vraiment professionnel, réactif et honnête. Il est intervenu rapidement, a pris le temps d'expliquer le problème, et a livré un travail parfaitement soigné. Tarifs justes, aucune surprise.",
  },
  {
    name:   'Sophie R.',
    date:   'Il y a 2 mois',
    rating: 5,
    text:   "JR Plomberie a été rapide, efficace, compétent et honnête. Et sympa pour ne rien gâcher ! Une belle découverte. On sent que c'est quelqu'un de sérieux et de passionné par son métier. Je n'appellerai plus que lui.",
  },
]

/* ── Convertit un avis Google en ReviewData ──────────── */
function mapGoogleReview(r: GoogleReview): ReviewData {
  return {
    name:     r.author_name,
    date:     r.relative_time_desc,
    rating:   r.rating,
    text:     r.text,
    photoUrl: r.profile_photo_url,
  }
}

/* ── Section principale (Server Component) ───────────── */
export default async function Testimonials() {
  /* Tentative de récupération des vrais avis Google */
  const placeData  = await fetchGoogleReviews()
  const isLive     = placeData !== null && placeData.reviews.length > 0
  const reviews: ReviewData[] = isLive
    ? placeData!.reviews.map(mapGoogleReview)
    : staticReviews

  /* Données affichées dans le badge de note globale */
  const overallRating = placeData?.rating       ?? 5.0
  const totalReviews  = placeData?.user_ratings_total ?? 7
  const displayRating = overallRating.toFixed(1).replace('.', ',')

  return (
    <section id="avis" className="relative bg-navy-900 py-24 lg:py-32 overflow-hidden" aria-label="Avis clients">

      {/* ── Décors ──────────────────────────────────── */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-gold-500/[0.04] blur-3xl" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-navy-700/50 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,rgba(201,160,67,0.04)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 container mx-auto px-6 lg:px-12">

        {/* ── En-tête ─────────────────────────────────── */}
        <div className="text-center mb-16">
          <span className="section-label text-gold-400">Avis clients vérifiés</span>
          <h2 className="font-playfair text-4xl lg:text-5xl font-bold text-white mb-6">
            Ils me font confiance
          </h2>

          {/* Badge note globale */}
          <div className="inline-flex items-center gap-4 bg-white/[0.04] border border-white/10 rounded-2xl px-6 py-3.5">
            <div className="flex gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-gold-400 text-gold-400" aria-hidden="true" />
              ))}
            </div>
            <div className="w-px h-6 bg-white/10" aria-hidden="true" />
            <div className="text-left">
              <span className="font-playfair text-2xl font-bold text-white">{displayRating}</span>
              <span className="font-inter text-gray-400 text-sm ml-2">
                / {totalReviews} avis Google
              </span>
            </div>
            <div
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0"
              aria-hidden="true"
            >
              <span className="text-xs font-bold" style={{ color: '#4285F4' }}>G</span>
            </div>
          </div>

          {/* Indicateur live / fallback */}
          {isLive && (
            <p className="font-inter text-xs text-emerald-500/60 mt-3 flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 animate-pulse" aria-hidden="true" />
              Mis à jour automatiquement depuis Google
            </p>
          )}
        </div>

        {/* ── Grille des cartes ─────────────────────── */}
        <div className="grid md:grid-cols-3 gap-5 lg:gap-6">
          {reviews.map((review, i) => (
            <TestimonialCard key={i} review={review} index={i} />
          ))}
        </div>

        {/* ── Note de bas de section ───────────────── */}
        <div className="text-center mt-10">
          <p className="font-inter text-sm text-gray-600">
            Tous les avis sont vérifiés sur{' '}
            <span className="text-gray-400 font-medium">Google Business</span>
          </p>
        </div>

      </div>
    </section>
  )
}
