/**
 * googleReviews.ts
 * ─────────────────────────────────────────────────────────────────────────────
 * Récupère les avis Google via l'API Places de Google Maps Platform.
 *
 * CONFIGURATION (une seule fois) :
 *  1. Aller sur https://console.cloud.google.com → activer "Places API (New)"
 *  2. Créer une clé API → ajouter dans .env.local :
 *       GOOGLE_PLACES_API_KEY=AIza...
 *  3. Trouver le Place ID de JR Plomberie Chauffage via :
 *       https://developers.google.com/maps/documentation/javascript/examples/places-placeid-finder
 *     → ajouter dans .env.local :
 *       GOOGLE_PLACE_ID=ChIJ...
 *  4. Redémarrer le serveur : npm run dev
 *
 * FONCTIONNEMENT :
 *  - L'ISR (Incremental Static Regeneration) revalide la page toutes les 24h.
 *  - Les nouveaux avis Google apparaissent donc automatiquement dans les 24h.
 *  - En l'absence de clé API, les avis de fallback s'affichent (voir Testimonials.tsx).
 *
 * LIMITE GOOGLE PLACES API :
 *  - Maximum 5 avis retournés (limitation de l'API Places v1).
 *  - Google sélectionne les avis les plus pertinents/récents.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export interface GoogleReview {
  author_name:        string
  author_url?:        string
  profile_photo_url?: string
  rating:             number
  relative_time_desc: string
  text:               string
  time:               number
}

export interface PlaceDetails {
  name:              string
  rating:            number
  user_ratings_total: number
  reviews:           GoogleReview[]
}

/**
 * Récupère les détails de l'établissement + ses avis depuis l'API Google Places.
 * Retourne `null` si la clé API ou le Place ID ne sont pas configurés.
 */
export async function fetchGoogleReviews(): Promise<PlaceDetails | null> {
  const apiKey  = process.env.GOOGLE_PLACES_API_KEY
  const placeId = process.env.GOOGLE_PLACE_ID

  // Fallback silencieux si les variables d'env ne sont pas encore configurées
  if (!apiKey || !placeId) {
    console.info('[googleReviews] Clé API ou Place ID manquant — avis statiques affichés.')
    return null
  }

  const url = new URL('https://maps.googleapis.com/maps/api/place/details/json')
  url.searchParams.set('place_id', placeId)
  url.searchParams.set('fields',   'name,rating,user_ratings_total,reviews')
  url.searchParams.set('language', 'fr')
  url.searchParams.set('reviews_sort', 'newest')
  url.searchParams.set('key', apiKey)

  try {
    const res = await fetch(url.toString(), {
      // ISR : revalide toutes les 24h (86 400 secondes)
      next: { revalidate: 86400 },
    })

    if (!res.ok) {
      console.error('[googleReviews] Erreur HTTP :', res.status, res.statusText)
      return null
    }

    const data = await res.json()

    if (data.status !== 'OK') {
      console.error('[googleReviews] Réponse API :', data.status, data.error_message ?? '')
      return null
    }

    const result = data.result as PlaceDetails

    // Filtrer les avis sans texte
    result.reviews = (result.reviews ?? []).filter((r) => r.text && r.text.trim().length > 0)

    return result
  } catch (err) {
    console.error('[googleReviews] Erreur réseau :', err)
    return null
  }
}
