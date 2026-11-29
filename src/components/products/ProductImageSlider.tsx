'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'

const PRODUCT_SLIDE_MS = 3600

const CARD_SIZES =
  '(max-width: 640px) 85vw, (max-width: 768px) 40vw, (max-width: 1024px) 28vw, (max-width: 1280px) 21vw, (max-width: 1536px) 17vw, 14vw'

interface ProductImageSliderProps {
  images: string[]
  alt: string
  sizes?: string
  eagerFirst?: boolean
}

export function ProductImageSlider({
  images,
  alt,
  sizes = CARD_SIZES,
  eagerFirst = false,
}: ProductImageSliderProps) {
  const slides = images.slice(0, 3)
  const total = slides.length
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (total < 2 || paused) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % total)
    }, PRODUCT_SLIDE_MS)

    return () => window.clearInterval(timer)
  }, [total, paused])

  if (total === 0) return null

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {slides.map((src, index) => {
        const isActive = index === active

        return (
          <div
            key={`${src}-${index}`}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isActive ? 'scale-100 opacity-100' : 'scale-105 opacity-0'
            }`}
          >
            <Image
              src={src}
              alt={isActive ? alt : ''}
              fill
              sizes={sizes}
              loading={eagerFirst && index === 0 ? 'eager' : 'lazy'}
              className="object-cover object-center"
            />
          </div>
        )
      })}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />

      {total > 1 && (
        <div
          aria-hidden="true"
          className="absolute right-3 bottom-3 z-10 flex items-center gap-1.5"
        >
          {slides.map((src, index) => (
            <span
              key={`${src}-dot-${index}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                index === active ? 'w-4 bg-gold' : 'w-1.5 bg-white/60'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}
