"use client"

import { useRef } from "react"
import { motion } from "framer-motion"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { ProductCard } from "@/components/cards/ProductCard"
import type { Product } from "@/lib/types"
import { cn } from "@/lib/utils"

interface HorizontalScrollSectionProps {
  title: string
  icon: string
  products: Product[]
  className?: string
}

export function HorizontalScrollSection({
  title,
  icon,
  products,
  className,
}: HorizontalScrollSectionProps) {
  const scrollRef = useRef<HTMLDivElement>(null)

  const scroll = (dir: "left" | "right") => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({
        left: dir === "right" ? 280 : -280,
        behavior: "smooth",
      })
    }
  }

  if (products.length === 0) return null

  return (
    <section className={cn("max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", className)}>
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <motion.h2
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="font-serif font-bold text-xl sm:text-2xl text-foreground flex items-center gap-2"
        >
          <span>{icon}</span>
          {title}
        </motion.h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll("left")}
            className="p-2 rounded-xl border border-border hover:bg-secondary transition-colors"
            aria-label="Défiler à gauche"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll("right")}
            className="p-2 rounded-xl border border-border hover:bg-secondary transition-colors"
            aria-label="Défiler à droite"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Scroll container */}
      <div
        ref={scrollRef}
        className="flex gap-4 overflow-x-auto scrollbar-hide pb-4"
      >
        {products.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            className="shrink-0 w-48 sm:w-56"
          >
            <ProductCard product={product} />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
