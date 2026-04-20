import Navbar                from '@/components/Navbar'
import Hero                  from '@/components/Hero'
import Reassurance           from '@/components/Reassurance'
import Services              from '@/components/Services'
import MaintenanceChaudiere  from '@/components/MaintenanceChaudiere'
import About                 from '@/components/About'
import Testimonials          from '@/components/Testimonials'
import Process               from '@/components/Process'
import CTASection            from '@/components/CTASection'
import Footer                from '@/components/Footer'
import MobileCallBar         from '@/components/MobileCallBar'

export default function Home() {
  return (
    <>
      {/* Navigation sticky */}
      <Navbar />

      <main>
        {/* 1. Hero : impression immédiate, CTA appel */}
        <Hero />

        {/* 2. Réassurance : preuves sociales, confiance */}
        <Reassurance />

        {/* 3. Services : cartes plomberie et chauffage */}
        <Services />

        {/* 4. Entretien annuel chaudière : obligation légale + arguments */}
        <MaintenanceChaudiere />

        {/* 5. À propos : Josselin Rioul, artisan de confiance */}
        <About />

        {/* 6. Témoignages : avis clients Google */}
        <Testimonials />

        {/* 7. Process : comment ça se passe */}
        <Process />

        {/* 8. CTA final : appel à l'action fort */}
        <CTASection />
      </main>

      {/* Pied de page */}
      <Footer />

      {/* Barre d'appel sticky sur mobile */}
      <MobileCallBar />
    </>
  )
}
