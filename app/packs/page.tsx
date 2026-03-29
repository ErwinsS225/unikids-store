"use client"

import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { PackCard } from "@/components/cards/PackCard"
import { HorizontalScrollSection } from "@/components/sections/HorizontalScrollSection"
import { useAdminStore } from "@/lib/store/store"
import { PACK_CONFIGS } from "@/lib/types"
import { Info } from "lucide-react"

export default function PacksPage() {
  const { products } = useAdminStore()

  const basiqueProduits = products.filter((p) => p.pack_type === "basique")
  const deboutProduits = products.filter((p) => p.pack_type === "debout")
  const caviarProduits = products.filter((p) => p.pack_type === "caviar")

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-primary/10 text-primary text-sm font-bold px-3 py-1 rounded-full mb-4">
            Nos Packs
          </span>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-foreground mb-3">
            Choisissez votre formule
          </h1>
          <p className="text-muted-foreground text-sm max-w-md mx-auto leading-relaxed">
            Trois packs exclusifs conçus pour s&apos;adapter à tous les budgets et toutes les envies.
            Composez votre sélection et profitez de prix fixes avantageux.
          </p>
        </motion.div>

        {/* Pack rule notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-accent/30 border border-accent rounded-2xl p-4 mb-10 flex items-start gap-3"
        >
          <Info className="w-4 h-4 text-accent-foreground mt-0.5 shrink-0" />
          <p className="text-sm text-accent-foreground">
            <strong>Règle importante :</strong> Vous ne pouvez pas mélanger les packs. Une fois un produit ajouté au panier, votre pack est verrouillé jusqu&apos;à ce que vous vidiez votre panier.
          </p>
        </motion.div>

        {/* Pack cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {(["basique", "debout", "caviar"] as const).map((type, i) => (
            <motion.div
              key={type}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <PackCard packType={type} large />
            </motion.div>
          ))}
        </div>

        {/* Products per pack */}
        <div className="space-y-12">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xs font-bold bg-green-100 text-green-700 px-3 py-1 rounded-full border border-green-200">
                BASIQUE
              </span>
            </div>
            <HorizontalScrollSection
              title={PACK_CONFIGS.basique.label}
              icon="🟢"
              products={basiqueProduits}
            />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xs font-bold bg-blue-100 text-blue-700 px-3 py-1 rounded-full border border-blue-200">
                DEBOUT
              </span>
            </div>
            <HorizontalScrollSection
              title={PACK_CONFIGS.debout.label}
              icon="🔵"
              products={deboutProduits}
            />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-xs font-bold bg-amber-100 text-amber-700 px-3 py-1 rounded-full border border-amber-200">
                CAVIAR
              </span>
            </div>
            <HorizontalScrollSection
              title={PACK_CONFIGS.caviar.label}
              icon="🟡"
              products={caviarProduits}
            />
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}
