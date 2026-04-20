import { Phone } from 'lucide-react'

/**
 * Barre d'appel sticky sur mobile — visible uniquement sur petits écrans.
 * Positionnée en bas avec padding pour éviter d'être masquée par la barre d'OS.
 */
export default function MobileCallBar() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 md:hidden safe-bottom" role="complementary" aria-label="Appel rapide">
      <a
        href="tel:0684147991"
        aria-label="Appeler JR Plomberie Chauffage au 06 84 14 79 91"
        className="flex items-center justify-center gap-3 bg-gold-500 active:bg-gold-600 text-navy-900 font-inter font-bold text-base py-4 pb-[calc(1rem+env(safe-area-inset-bottom,0px))] shadow-[0_-4px_20px_rgba(0,0,0,0.25)] transition-colors"
      >
        <Phone className="w-5 h-5" aria-hidden="true" />
        Appeler maintenant · 06 84 14 79 91
      </a>
    </div>
  )
}
