"use client"

import { useState, useEffect, useCallback } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"

const SLIDES = [
  {
    image: "/images/hero-1.jpg",
    tag: "Nouvelle Collection",
    title: "Habillez votre bébé avec amour",
    subtitle: "Vêtements doux, confortables et stylés pour votre petit trésor",
    cta: "Découvrir",
    href: "/produits",
  },
  {
    image: "/images/hero-2.jpg",
    tag: "Offre Exclusive",
    title: "Offres packs exclusifs",
    subtitle: "Constituez votre pack personnalisé — Basique, Debout ou Caviar",
    cta: "Voir les packs",
    href: "/packs",
  },
  {
    image: "/images/hero-3.jpg",
    tag: "Qualité Premium",
    title: "Qualité premium à prix doux",
    subtitle: "Des matières douces certifiées, idéales pour la peau sensible de bébé",
    cta: "Acheter maintenant",
    href: "/produits",
  },
]

export function HeroSlider() {
  const [current, setCurrent] = useState(0)
  const [direction, setDirection] = useState(1)

  const next = useCallback(() => {
    setDirection(1)
    setCurrent((c) => (c + 1) % SLIDES.length)
  }, [])

  const prev = () => {
    setDirection(-1)
    setCurrent((c) => (c - 1 + SLIDES.length) % SLIDES.length)
  }

  useEffect(() => {
    const timer = setInterval(next, 5000)
    return () => clearInterval(timer)
  }, [next])

  const slide = SLIDES[current]

  return (
    <section className="relative h-[70vh] min-h-[400px] max-h-[680px] overflow-hidden rounded-3xl mx-4 sm:mx-6 lg:mx-8 mt-4">
      {/* Slides */}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={current}
          custom={direction}
          initial={{ x: direction > 0 ? "100%" : "-100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: direction > 0 ? "-100%" : "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title}
            fill
            priority={current === 0}
            className="object-cover"
            sizes="100vw"
          />
          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-14 w-full">
              <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="max-w-lg"
              >
                <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full mb-4">
                  {slide.tag}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white text-balance leading-tight mb-4">
                  {slide.title}
                </h1>
                <p className="text-white/85 text-sm sm:text-base leading-relaxed mb-6">
                  {slide.subtitle}
                </p>
                <Link
                  href={slide.href}
                  className="inline-flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-6 py-3 rounded-2xl transition-colors text-sm"
                >
                  {slide.cta}
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full transition-colors"
        aria-label="Précédent"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/20 hover:bg-white/40 backdrop-blur-sm text-white rounded-full transition-colors"
        aria-label="Suivant"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i) }}
            aria-label={`Slide ${i + 1}`}
            className={cn(
              "transition-all duration-300 rounded-full",
              i === current
                ? "w-6 h-2 bg-white"
                : "w-2 h-2 bg-white/50 hover:bg-white/75"
            )}
          />
        ))}
      </div>
    </section>
  )
}
