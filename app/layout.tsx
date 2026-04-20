import type { Metadata } from 'next'
import { Playfair_Display, Inter } from 'next/font/google'
import './globals.css'

/* ─── Fonts ─────────────────────────────────────────────────────────── */
const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700', '800'],
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
})

/* ─── SEO Metadata ───────────────────────────────────────────────── */
export const metadata: Metadata = {
  title: 'JR Plomberie Chauffage - Plombier Chauffagiste Yvelines 78 et Eure 27',
  description:
    "JR Plomberie Chauffage, Josselin Rioul, artisan plombier chauffagiste dans les Yvelines (78) et l'Eure (27). Intervention rapide, devis gratuit. Fuite d'eau, chauffe-eau, douche, WC, entretien chaudière. ☎ 06 84 14 79 91",
  keywords: [
    'plombier',
    'plombier chauffagiste',
    'plombier Yvelines',
    'plombier 78',
    'plombier Eure',
    'plombier 27',
    'dépannage plomberie',
    'fuite eau',
    'réparation fuite',
    'chauffe-eau',
    'installation sanitaire',
    'réparation plomberie',
    'chauffagiste',
    'entretien chaudière',
    'pose douche',
    'JR Plomberie Chauffage',
    'Josselin Rioul',
  ].join(', '),
  robots: 'index, follow',
  openGraph: {
    title: 'JR Plomberie Chauffage — Plombier Chauffagiste de confiance',
    description:
      'Artisan plombier chauffagiste. Intervention rapide, travail soigné, devis honnête. ☎ 06 84 14 79 91',
    type: 'website',
    locale: 'fr_FR',
  },
}

/* ─── Root Layout ─────────────────────────────────────────────────── */
export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="fr" className={`${playfair.variable} ${inter.variable}`}>
      <head>
        {/* Structured Data — Local Business (SEO local) */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Plumber',
              name: 'JR Plomberie Chauffage',
              description: "Artisan plombier chauffagiste indépendant. Intervention rapide dans les Yvelines (78) et l'Eure (27).",
              telephone: '+33684147991',
              email: 'jr.plombier.chauffagiste@gmail.com',
              areaServed: [
                { '@type': 'AdministrativeArea', name: 'Yvelines', identifier: '78' },
                { '@type': 'AdministrativeArea', name: 'Eure', identifier: '27' },
              ],
              aggregateRating: {
                '@type': 'AggregateRating',
                ratingValue: '5',
                reviewCount: '7',
                bestRating: '5',
                worstRating: '1',
              },
              priceRange: '€€',
            }),
          }}
        />
      </head>
      <body className="font-inter antialiased bg-white">{children}</body>
    </html>
  )
}
