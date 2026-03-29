"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Package, ArrowRight, CheckCircle2 } from "lucide-react"
import { PACK_CONFIGS, formatPrice } from "@/lib/types"
import { cn } from "@/lib/utils"

const PACK_DETAILS = {
  basique: {
    color: "from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
    border: "border-green-200 dark:border-green-800",
    icon: "text-green-600",
    btn: "bg-green-600 hover:bg-green-700 text-white",
    features: [
      "Jusqu'à 10 articles",
      "Prix fixe 12 500 FCFA",
      "Idéal pour débutants",
      "Paiement unique",
    ],
  },
  debout: {
    color: "from-blue-50 to-sky-50 dark:from-blue-950/30 dark:to-sky-950/30",
    border: "border-blue-200 dark:border-blue-800",
    icon: "text-blue-600",
    btn: "bg-blue-600 hover:bg-blue-700 text-white",
    features: [
      "Jusqu'à 10 articles",
      "Prix fixe 16 500 FCFA",
      "Sélection premium",
      "Meilleure qualité",
    ],
  },
  caviar: {
    color: "from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30",
    border: "border-amber-200 dark:border-amber-800",
    icon: "text-amber-600",
    btn: "bg-amber-500 hover:bg-amber-600 text-white",
    features: [
      "Articles illimités",
      "Prix réels des produits",
      "Minimum 20 000 FCFA",
      "Le must du luxe bébé",
    ],
  },
}

interface PackCardProps {
  packType: "basique" | "debout" | "caviar"
  large?: boolean
}

export function PackCard({ packType, large }: PackCardProps) {
  const config = PACK_CONFIGS[packType]
  const details = PACK_DETAILS[packType]

  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      transition={{ type: "spring", stiffness: 260, damping: 20 }}
    >
      <div
        className={cn(
          "rounded-2xl border bg-gradient-to-br p-6 flex flex-col h-full",
          details.color,
          details.border
        )}
      >
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div
            className={cn(
              "p-3 rounded-2xl bg-white/60 dark:bg-black/20",
              details.icon
            )}
          >
            <Package className="w-6 h-6" />
          </div>
          {packType === "caviar" && (
            <span className="text-xs font-bold bg-amber-500 text-white px-2.5 py-1 rounded-full">
              PREMIUM
            </span>
          )}
        </div>

        <h3 className="font-serif font-bold text-xl text-foreground mb-1">
          {config.label}
        </h3>
        <p className="text-sm text-muted-foreground mb-4 flex-1">
          {config.description}
        </p>

        {/* Price */}
        <div className="mb-5">
          {config.fixedPrice ? (
            <div>
              <span className="text-2xl font-bold text-foreground">
                {formatPrice(config.fixedPrice)}
              </span>
              <span className="text-sm text-muted-foreground ml-1">/ pack</span>
            </div>
          ) : (
            <div>
              <span className="text-sm text-muted-foreground">À partir de</span>
              <br />
              <span className="text-2xl font-bold text-foreground">
                {formatPrice(config.minTotal!)}
              </span>
            </div>
          )}
        </div>

        {/* Features */}
        {large && (
          <ul className="space-y-2 mb-5">
            {details.features.map((feature) => (
              <li key={feature} className="flex items-center gap-2 text-sm text-foreground/80">
                <CheckCircle2 className={cn("w-4 h-4 shrink-0", details.icon)} />
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* CTA */}
        <Link
          href={`/packs/${packType}`}
          className={cn(
            "flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl font-semibold text-sm transition-colors",
            details.btn
          )}
        >
          Voir les articles
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </motion.div>
  )
}
