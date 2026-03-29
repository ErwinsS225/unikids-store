"use client"

import { useState, useMemo, Suspense } from "react"
import { useSearchParams } from "next/navigation"
import { motion } from "framer-motion"
import { Search, SlidersHorizontal, X } from "lucide-react"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { ProductCard } from "@/components/cards/ProductCard"
import { useAdminStore } from "@/lib/store/store"
import type { PackType } from "@/lib/types"
import { cn } from "@/lib/utils"

const CATEGORIES = [
  { value: "all", label: "Tous" },
  { value: "bodies", label: "Bodies" },
  { value: "salopettes", label: "Salopettes" },
  { value: "robes", label: "Robes" },
  { value: "gilets", label: "Gilets" },
  { value: "jupes", label: "Jupes" },
  { value: "pyjamas", label: "Pyjamas" },
  { value: "accessoires", label: "Accessoires" },
  { value: "linge", label: "Linge" },
]

const PACK_FILTERS = [
  { value: "all", label: "Tous les packs" },
  { value: "basique", label: "Pack Basique" },
  { value: "debout", label: "Pack Debout" },
  { value: "caviar", label: "Pack Caviar" },
]

function ProductsContent() {
  const searchParams = useSearchParams()
  const { products } = useAdminStore()

  const [search, setSearch] = useState(searchParams.get("q") ?? "")
  const [category, setCategory] = useState("all")
  const [packFilter, setPackFilter] = useState<string>(searchParams.get("pack") ?? "all")
  const [promoOnly, setPromoOnly] = useState(false)
  const [newOnly, setNewOnly] = useState(false)
  const [showFilters, setShowFilters] = useState(false)
  const [sort, setSort] = useState("default")

  const filtered = useMemo(() => {
    let list = [...products]

    if (search) {
      const q = search.toLowerCase()
      list = list.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
    }
    if (category !== "all") list = list.filter((p) => p.category === category)
    if (packFilter !== "all") list = list.filter((p) => p.pack_type === packFilter)
    if (promoOnly) list = list.filter((p) => p.isPromo)
    if (newOnly) list = list.filter((p) => p.isNew)

    if (sort === "price-asc") list.sort((a, b) => a.price - b.price)
    if (sort === "price-desc") list.sort((a, b) => b.price - a.price)
    if (sort === "new") list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))

    return list
  }, [products, search, category, packFilter, promoOnly, newOnly, sort])

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif font-bold text-3xl text-foreground mb-2">Tous les produits</h1>
          <p className="text-muted-foreground text-sm">
            {filtered.length} produit{filtered.length !== 1 ? "s" : ""} disponible{filtered.length !== 1 ? "s" : ""}
          </p>
        </div>

        {/* Search + controls */}
        <div className="flex items-center gap-3 mb-6 flex-wrap">
          <div className="relative flex-1 min-w-48">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher un produit..."
              className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-card focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
            />
          </div>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="py-2.5 px-3 rounded-xl border border-border bg-card text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
          >
            <option value="default">Trier par défaut</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
            <option value="new">Nouveautés d&apos;abord</option>
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={cn(
              "flex items-center gap-2 py-2.5 px-4 rounded-xl border text-sm font-semibold transition-colors",
              showFilters
                ? "bg-primary text-primary-foreground border-primary"
                : "border-border bg-card hover:bg-secondary"
            )}
          >
            <SlidersHorizontal className="w-4 h-4" />
            Filtres
          </button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card border border-border rounded-2xl p-5 mb-6"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {/* Categories */}
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Catégorie</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.value}
                      onClick={() => setCategory(cat.value)}
                      className={cn(
                        "text-xs px-3 py-1 rounded-full border transition-colors",
                        category === cat.value
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:bg-secondary"
                      )}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pack type */}
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Type de pack</p>
                <div className="flex flex-wrap gap-2">
                  {PACK_FILTERS.map((pf) => (
                    <button
                      key={pf.value}
                      onClick={() => setPackFilter(pf.value)}
                      className={cn(
                        "text-xs px-3 py-1 rounded-full border transition-colors",
                        packFilter === pf.value
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:bg-secondary"
                      )}
                    >
                      {pf.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Toggle filters */}
              <div>
                <p className="text-xs font-bold text-muted-foreground uppercase mb-2">Options</p>
                <div className="flex flex-col gap-2">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={promoOnly}
                      onChange={(e) => setPromoOnly(e.target.checked)}
                      className="accent-primary"
                    />
                    <span className="text-sm">En promotion seulement</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={newOnly}
                      onChange={(e) => setNewOnly(e.target.checked)}
                      className="accent-primary"
                    />
                    <span className="text-sm">Nouveautés seulement</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Reset */}
            <button
              onClick={() => {
                setCategory("all")
                setPackFilter("all")
                setPromoOnly(false)
                setNewOnly(false)
                setSearch("")
                setSort("default")
              }}
              className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground hover:text-foreground"
            >
              <X className="w-3 h-3" />
              Réinitialiser les filtres
            </button>
          </motion.div>
        )}

        {/* Product Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 text-muted-foreground">
            <p className="font-semibold mb-1">Aucun produit trouvé</p>
            <p className="text-sm">Essayez de modifier vos filtres de recherche.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

export default function ProduitsPage() {
  return (
    <Suspense>
      <ProductsContent />
    </Suspense>
  )
}
