'use client'

import { useState, useEffect } from 'react'
import { Phone, Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Services',       href: '#services' },
  { label: 'Votre artisan',  href: '#artisan'  },
  { label: 'Avis clients',   href: '#avis'     },
  { label: 'Contact',        href: '#contact'  },
]

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-navy-950/95 backdrop-blur-lg shadow-[0_4px_30px_rgba(0,0,0,0.3)] py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-6 lg:px-12 flex items-center justify-between">

        {/* ── Logo ─────────────────────────────────────────── */}
        <a href="#" aria-label="JR Plomberie Chauffage — Accueil" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gold-500 flex items-center justify-center shadow-md group-hover:shadow-gold-glow transition-shadow duration-300">
            <span className="font-playfair font-bold text-navy-900 text-base leading-none">JR</span>
          </div>
          <div className="hidden sm:block">
            <p className="font-playfair text-white font-semibold text-sm leading-tight">JR Plomberie</p>
            <p className="font-inter text-gold-400 text-xs tracking-wider uppercase">Chauffage</p>
          </div>
        </a>

        {/* ── Desktop nav ──────────────────────────────────── */}
        <nav className="hidden md:flex items-center gap-8" aria-label="Navigation principale">
          {navLinks.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className="font-inter text-sm text-gray-400 hover:text-white transition-colors duration-200 relative group py-1"
            >
              {label}
              <span className="absolute bottom-0 left-0 w-0 group-hover:w-full h-px bg-gold-400 transition-all duration-300" />
            </a>
          ))}
        </nav>

        {/* ── Desktop CTA ──────────────────────────────────── */}
        <a
          href="tel:0684147991"
          aria-label="Appeler JR Plomberie Chauffage"
          className="hidden md:flex items-center gap-2.5 bg-gold-500 hover:bg-gold-400 text-navy-900 font-inter font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-300 hover:shadow-gold-glow"
        >
          <Phone className="w-4 h-4" />
          06 84 14 79 91
        </a>

        {/* ── Mobile toggle ─────────────────────────────────── */}
        <button
          className="md:hidden text-white p-1"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
        >
          {menuOpen
            ? <X   className="w-6 h-6" />
            : <Menu className="w-6 h-6" />
          }
        </button>
      </div>

      {/* ── Mobile menu ──────────────────────────────────────── */}
      {menuOpen && (
        <div className="md:hidden bg-navy-950/98 backdrop-blur-lg border-t border-white/5 px-6 py-6 animate-in slide-in-from-top-2 duration-200">
          <nav className="flex flex-col gap-1 mb-6" aria-label="Navigation mobile">
            {navLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="font-inter text-gray-300 py-3 px-2 border-b border-white/5 hover:text-white transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </nav>
          <a
            href="tel:0684147991"
            className="flex items-center justify-center gap-3 bg-gold-500 text-navy-900 font-inter font-bold px-6 py-3.5 rounded-xl w-full text-base"
            onClick={() => setMenuOpen(false)}
          >
            <Phone className="w-5 h-5" />
            06 84 14 79 91
          </a>
        </div>
      )}
    </header>
  )
}
