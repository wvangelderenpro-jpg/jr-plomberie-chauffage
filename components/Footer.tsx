import { Phone, Mail, MapPin } from 'lucide-react'

/* ── Services séparés par catégorie ─────────────────── */
const plomberieServices = [
  'Dépannage plomberie urgent',
  'Détection et réparation de fuites',
  'Réparation de tuyaux',
  'Pose et réparation de robinetterie',
  'Pose de douche complète',
  'Installation et réparation de WC',
  'Remplacement de joint et cartouche',
  'Installation sanitaire complète',
]

const chauffageServices = [
  'Pose de chauffe-eau électrique',
  'Pose de chauffe-eau thermodynamique',
  'Remplacement de chauffe-eau',
  'Entretien annuel de chaudière',
  'Réparation de chaudière',
  'Dépannage chauffagiste',
]

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/[0.04]" role="contentinfo">

      {/* ── Corps du footer ────────────────────────────── */}
      <div className="container mx-auto px-6 lg:px-12 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12">

          {/* Colonne 1 — Marque */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center flex-shrink-0">
                <span className="font-playfair font-bold text-navy-900 text-base leading-none">JR</span>
              </div>
              <div>
                <p className="font-playfair text-white font-semibold text-base leading-tight">
                  JR Plomberie Chauffage
                </p>
                <p className="font-inter text-xs text-gray-600 mt-0.5">Artisan plombier chauffagiste</p>
              </div>
            </div>
            <p className="font-inter text-sm text-gray-500 leading-relaxed max-w-xs">
              Artisan indépendant intervenant dans les Yvelines (78) et l&apos;Eure (27).
              Intervention rapide, travail soigné, devis honnête.
            </p>

            {/* Note Google */}
            <div className="flex items-center gap-2 mt-5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} className="w-3.5 h-3.5 fill-gold-400" viewBox="0 0 20 20" aria-hidden="true">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
              <span className="font-inter text-xs text-gray-500 ml-1">5,0 · 7 avis Google</span>
            </div>
          </div>

          {/* Colonne 2 — Plomberie */}
          <div>
            <h4 className="section-label text-gold-500 mb-4 text-[10px]">Plomberie</h4>
            <ul className="space-y-2" aria-label="Services de plomberie">
              {plomberieServices.map((s) => (
                <li key={s} className="font-inter text-xs text-gray-500 flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-500/50 flex-shrink-0 mt-1.5" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 — Chauffage */}
          <div>
            <h4 className="section-label text-gold-500 mb-4 text-[10px]">Chauffage</h4>
            <ul className="space-y-2" aria-label="Services de chauffage">
              {chauffageServices.map((s) => (
                <li key={s} className="font-inter text-xs text-gray-500 flex items-start gap-2">
                  <span className="w-1 h-1 rounded-full bg-gold-500/50 flex-shrink-0 mt-1.5" aria-hidden="true" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 — Contact */}
          <div id="contact">
            <h4 className="section-label text-gold-500 mb-4 text-[10px]">Contact</h4>
            <ul className="space-y-4" aria-label="Informations de contact">
              <li>
                <a
                  href="tel:0684147991"
                  aria-label="Appeler le 06 84 14 79 91"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/10 transition-colors">
                    <Phone className="w-4 h-4 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-gray-600">Téléphone</p>
                    <p className="font-inter text-sm text-gray-300 font-medium group-hover:text-white transition-colors">
                      06 84 14 79 91
                    </p>
                  </div>
                </a>
              </li>
              <li>
                <a
                  href="mailto:jr.plombier.chauffagiste@gmail.com"
                  aria-label="Envoyer un email"
                  className="flex items-center gap-3 group"
                >
                  <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center flex-shrink-0 group-hover:bg-gold-500/10 transition-colors">
                    <Mail className="w-4 h-4 text-gold-400" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-inter text-xs text-gray-600">Email</p>
                    <p className="font-inter text-xs text-gray-400 group-hover:text-white transition-colors break-all leading-relaxed">
                      jr.plombier.chauffagiste@gmail.com
                    </p>
                  </div>
                </a>
              </li>
              <li className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-navy-800 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-4 h-4 text-gold-400" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-inter text-xs text-gray-600">Zone d&apos;intervention</p>
                  <p className="font-inter text-sm text-gray-300 font-medium">Yvelines (78) · Eure (27)</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* ── Pied de page ─────────────────────────────── */}
        <div className="section-divider mb-8" role="separator" />
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="font-inter text-xs text-gray-700">
            © {new Date().getFullYear()} JR Plomberie Chauffage · Josselin Rioul
          </p>
          <p className="font-inter text-xs text-gray-700">
            Artisan Plombier Chauffagiste · Yvelines (78) · Eure (27)
          </p>
        </div>
      </div>
    </footer>
  )
}
