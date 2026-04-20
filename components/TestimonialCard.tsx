'use client'

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

export interface ReviewData {
  name:    string
  date:    string
  rating:  number
  text:    string
  photoUrl?: string
}

function StarRow({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`Note : ${count} sur 5`}>
      {Array.from({ length: Math.min(count, 5) }).map((_, i) => (
        <Star key={i} className="w-4 h-4 fill-gold-400 text-gold-400" aria-hidden="true" />
      ))}
    </div>
  )
}

export default function TestimonialCard({
  review,
  index,
}: {
  review: ReviewData
  index:  number
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.6, delay: index * 0.14, ease: [0.22, 1, 0.36, 1] }}
      className="relative card-dark p-7 flex flex-col"
    >
      {/* Guillemets décoratifs */}
      <Quote className="w-9 h-9 text-gold-500/20 mb-4 flex-shrink-0" aria-hidden="true" />

      {/* Étoiles */}
      <StarRow count={review.rating} />

      {/* Texte */}
      <blockquote className="font-inter text-gray-300 leading-relaxed text-[0.95rem] my-5 flex-1">
        &ldquo;{review.text}&rdquo;
      </blockquote>

      {/* Pied de carte */}
      <footer className="flex items-center justify-between pt-5 border-t border-white/[0.06]">
        <div className="flex items-center gap-3">
          {/* Avatar ou initiale */}
          {review.photoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={review.photoUrl}
              alt={review.name}
              className="w-8 h-8 rounded-full object-cover flex-shrink-0"
              referrerPolicy="no-referrer"
            />
          ) : (
            <div className="w-8 h-8 rounded-full bg-navy-700 border border-gold-500/20 flex items-center justify-center flex-shrink-0">
              <span className="font-inter text-xs font-bold text-gold-400">
                {review.name.charAt(0)}
              </span>
            </div>
          )}
          <div>
            <cite className="font-inter font-semibold text-white text-sm not-italic">
              {review.name}
            </cite>
            <p className="font-inter text-xs text-gray-600 mt-0.5">{review.date}</p>
          </div>
        </div>
        {/* Badge Google */}
        <div
          className="w-8 h-8 rounded-full bg-white flex items-center justify-center flex-shrink-0"
          aria-label="Avis Google vérifié"
        >
          <span className="text-xs font-bold" style={{ color: '#4285F4' }}>G</span>
        </div>
      </footer>
    </motion.article>
  )
}
