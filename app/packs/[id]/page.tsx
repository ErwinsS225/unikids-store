"use client"

import { useEffect, useState, useMemo } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Package,
  ShoppingCart,
  Plus,
  Minus,
  Check,
  Filter,
  X,
  ChevronDown,
  Search,
  Heart,
  Sparkles,
  AlertCircle,
  Info,
} from "lucide-react"
import { useStore } from "@/lib/store/store"
import { PACK_CONFIGS, formatPrice, type PackType, type Product } from "@/lib/types"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"

const PACK_STYLES = {
  basique: {
    gradient: "from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/30",
    border: "border-green-200 dark:border-green-800",
    accent: "text-green-600 dark:text-green-400",
    bg: "bg-green-600",
    bgLight: "bg-green-100 dark:bg-green-900/30",
    ring: "ring-green-500",
  },
  debout: {
    gradient: "from-blue-50 to-sky-50 dark:from-blue-950/30 dark:to-sky-950/30",
    border: "border-blue-200 dark:border-blue-800",
    accent: "text-blue-600 dark:text-blue-400",
    bg: "bg-blue-600",
    bgLight: "bg-blue-100 dark:bg-blue-900/30",
    ring: "ring-blue-500",
  },
  caviar: {
    gradient: "from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/30",
    border: "border-amber-200 dark:border-amber-800",
    accent: "text-amber-600 dark:text-amber-400",
    bg: "bg-amber-500",
    bgLight: "bg-amber-100 dark:bg-amber-900/30",
    ring: "ring-amber-500",
  },
}

export default function PackDetailPage() {
  const params = useParams()
  const router = useRouter()
  const packId = params.id as PackType

  const {
    products,
    cart,
    selectedPack,
    setSelectedPack,
    addToCart,
    removeFromCart,
    getCartItemQuantity,
    getTotalCartItems,
    wishlist,
    toggleWishlist,
  } = useStore()

  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState<string>("all")
  const [selectedSize, setSelectedSize] = useState<string>("all")
  const [sortBy, setSortBy] = useState<string>("default")
  const [filterOpen, setFilterOpen] = useState(false)

  // Validate pack type
  const isValidPack = ["basique", "debout", "caviar"].includes(packId)
  const packConfig = isValidPack ? PACK_CONFIGS[packId] : null
  const packStyle = isValidPack ? PACK_STYLES[packId] : null

  // Set selected pack on mount
  useEffect(() => {
    if (isValidPack && selectedPack !== packId) {
      setSelectedPack(packId)
    }
  }, [packId, isValidPack, selectedPack, setSelectedPack])

  // Filter products for this pack
  const packProducts = useMemo(() => {
    return products.filter((p) => p.pack_type === packId)
  }, [products, packId])

  // Get unique categories and sizes
  const categories = useMemo(() => {
    const cats = [...new Set(packProducts.map((p) => p.category))]
    return cats.sort()
  }, [packProducts])

  const sizes = useMemo(() => {
    const szs = [...new Set(packProducts.map((p) => p.size))]
    return szs.sort()
  }, [packProducts])

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...packProducts]

    // Search
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      )
    }

    // Category filter
    if (selectedCategory !== "all") {
      result = result.filter((p) => p.category === selectedCategory)
    }

    // Size filter
    if (selectedSize !== "all") {
      result = result.filter((p) => p.size === selectedSize)
    }

    // Sort
    switch (sortBy) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price)
        break
      case "price-desc":
        result.sort((a, b) => b.price - a.price)
        break
      case "name-asc":
        result.sort((a, b) => a.name.localeCompare(b.name))
        break
      case "new":
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0))
        break
      case "promo":
        result.sort((a, b) => (b.isPromo ? 1 : 0) - (a.isPromo ? 1 : 0))
        break
    }

    return result
  }, [packProducts, searchQuery, selectedCategory, selectedSize, sortBy])

  // Calculate pack status
  const totalItems = getTotalCartItems()
  const maxItems = packConfig?.maxItems ?? null
  const isAtLimit = maxItems !== null && totalItems >= maxItems
  const canAddMore = !isAtLimit

  // Calculate total for Caviar
  const cartTotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  }, [cart])

  const minTotal = packConfig?.minTotal ?? 0
  const isBelowMinimum = packId === "caviar" && cartTotal < minTotal

  if (!isValidPack || !packConfig || !packStyle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Pack non trouvé</h1>
          <Link href="/packs" className="text-primary underline">
            Retour aux packs
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <div className={cn("pt-24 pb-8 bg-gradient-to-br", packStyle.gradient)}>
        <div className="container mx-auto px-4">
          {/* Breadcrumb */}
          <Link
            href="/packs"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Tous les packs
          </Link>

          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <div className={cn("p-2 rounded-xl", packStyle.bgLight)}>
                  <Package className={cn("w-6 h-6", packStyle.accent)} />
                </div>
                <Badge className={cn(packStyle.bg, "text-white")}>
                  {packConfig.badge}
                </Badge>
              </div>
              <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
                {packConfig.label}
              </h1>
              <p className="text-muted-foreground max-w-lg">
                {packConfig.description}
              </p>
            </div>

            {/* Pack Status Card */}
            <div
              className={cn(
                "bg-white dark:bg-card rounded-2xl border p-5 min-w-[280px]",
                packStyle.border
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm text-muted-foreground">Votre sélection</span>
                {packConfig.fixedPrice && (
                  <Badge variant="outline" className={packStyle.accent}>
                    Prix fixe
                  </Badge>
                )}
              </div>

              <div className="space-y-2">
                {/* Items count */}
                <div className="flex items-center justify-between">
                  <span className="text-foreground">Articles</span>
                  <span className={cn("font-bold", packStyle.accent)}>
                    {totalItems}
                    {maxItems && ` / ${maxItems}`}
                  </span>
                </div>

                {/* Progress bar for limited packs */}
                {maxItems && (
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <motion.div
                      className={cn("h-full rounded-full", packStyle.bg)}
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.min((totalItems / maxItems) * 100, 100)}%` }}
                      transition={{ duration: 0.3 }}
                    />
                  </div>
                )}

                {/* Total */}
                <div className="flex items-center justify-between pt-2 border-t">
                  <span className="text-foreground font-medium">Total</span>
                  <span className="text-xl font-bold text-foreground">
                    {packConfig.fixedPrice
                      ? formatPrice(packConfig.fixedPrice)
                      : formatPrice(cartTotal)}
                  </span>
                </div>

                {/* Minimum warning for Caviar */}
                {packId === "caviar" && isBelowMinimum && (
                  <div className="flex items-center gap-2 text-amber-600 text-sm pt-1">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>Minimum {formatPrice(minTotal)} requis</span>
                  </div>
                )}
              </div>

              {/* Go to cart button */}
              {totalItems > 0 && (
                <Button
                  onClick={() => router.push("/panier")}
                  className={cn("w-full mt-4", packStyle.bg, "hover:opacity-90 text-white")}
                  disabled={isBelowMinimum}
                >
                  <ShoppingCart className="w-4 h-4 mr-2" />
                  Voir le panier
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-16 z-30 bg-background/95 backdrop-blur border-b">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-3 flex-wrap">
            {/* Search */}
            <div className="relative flex-1 min-w-[200px] max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Rechercher..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Desktop filters */}
            <div className="hidden md:flex items-center gap-3">
              <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Catégorie" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes catégories</SelectItem>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat} className="capitalize">
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedSize} onValueChange={setSelectedSize}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="Taille" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes tailles</SelectItem>
                  {sizes.map((size) => (
                    <SelectItem key={size} value={size}>
                      {size}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Trier par" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="default">Par défaut</SelectItem>
                  <SelectItem value="price-asc">Prix croissant</SelectItem>
                  <SelectItem value="price-desc">Prix décroissant</SelectItem>
                  <SelectItem value="name-asc">Nom A-Z</SelectItem>
                  <SelectItem value="new">Nouveautés</SelectItem>
                  <SelectItem value="promo">Promotions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Mobile filter button */}
            <Sheet open={filterOpen} onOpenChange={setFilterOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon" className="md:hidden">
                  <Filter className="w-4 h-4" />
                </Button>
              </SheetTrigger>
              <SheetContent side="bottom" className="h-[60vh]">
                <SheetHeader>
                  <SheetTitle>Filtres</SheetTitle>
                </SheetHeader>
                <div className="mt-6 space-y-6">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Catégorie</label>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger>
                        <SelectValue placeholder="Catégorie" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes catégories</SelectItem>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat} className="capitalize">
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Taille</label>
                    <Select value={selectedSize} onValueChange={setSelectedSize}>
                      <SelectTrigger>
                        <SelectValue placeholder="Taille" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">Toutes tailles</SelectItem>
                        {sizes.map((size) => (
                          <SelectItem key={size} value={size}>
                            {size}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="text-sm font-medium mb-2 block">Trier par</label>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger>
                        <SelectValue placeholder="Trier par" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Par défaut</SelectItem>
                        <SelectItem value="price-asc">Prix croissant</SelectItem>
                        <SelectItem value="price-desc">Prix décroissant</SelectItem>
                        <SelectItem value="name-asc">Nom A-Z</SelectItem>
                        <SelectItem value="new">Nouveautés</SelectItem>
                        <SelectItem value="promo">Promotions</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <Button onClick={() => setFilterOpen(false)} className="w-full">
                    Appliquer les filtres
                  </Button>
                </div>
              </SheetContent>
            </Sheet>

            {/* Results count */}
            <div className="text-sm text-muted-foreground ml-auto">
              {filteredProducts.length} article{filteredProducts.length !== 1 ? "s" : ""}
            </div>
          </div>

          {/* Active filters */}
          {(selectedCategory !== "all" || selectedSize !== "all" || searchQuery) && (
            <div className="flex items-center gap-2 mt-3 flex-wrap">
              {searchQuery && (
                <Badge variant="secondary" className="gap-1">
                  Recherche: {searchQuery}
                  <button onClick={() => setSearchQuery("")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedCategory !== "all" && (
                <Badge variant="secondary" className="gap-1 capitalize">
                  {selectedCategory}
                  <button onClick={() => setSelectedCategory("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              {selectedSize !== "all" && (
                <Badge variant="secondary" className="gap-1">
                  Taille: {selectedSize}
                  <button onClick={() => setSelectedSize("all")}>
                    <X className="w-3 h-3" />
                  </button>
                </Badge>
              )}
              <button
                onClick={() => {
                  setSearchQuery("")
                  setSelectedCategory("all")
                  setSelectedSize("all")
                }}
                className="text-sm text-muted-foreground hover:text-foreground"
              >
                Effacer tout
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Products Grid */}
      <main className="container mx-auto px-4 py-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-16 h-16 mx-auto text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">Aucun article trouvé</h2>
            <p className="text-muted-foreground mb-4">
              Essayez de modifier vos filtres de recherche
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("")
                setSelectedCategory("all")
                setSelectedSize("all")
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            <AnimatePresence mode="popLayout">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  packStyle={packStyle}
                  packId={packId}
                  canAddMore={canAddMore}
                  quantity={getCartItemQuantity(product.id)}
                  onAdd={() => addToCart(product)}
                  onRemove={() => removeFromCart(product.id)}
                  isWishlisted={wishlist.includes(product.id)}
                  onToggleWishlist={() => toggleWishlist(product.id)}
                />
              ))}
            </AnimatePresence>
          </div>
        )}
      </main>

      {/* Floating Cart Summary (Mobile) */}
      {totalItems > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed bottom-20 left-4 right-4 md:hidden z-40"
        >
          <Button
            onClick={() => router.push("/panier")}
            className={cn(
              "w-full py-6 rounded-2xl shadow-lg",
              packStyle.bg,
              "hover:opacity-90 text-white"
            )}
            disabled={isBelowMinimum}
          >
            <div className="flex items-center justify-between w-full">
              <div className="flex items-center gap-2">
                <ShoppingCart className="w-5 h-5" />
                <span className="font-semibold">{totalItems} article{totalItems !== 1 ? "s" : ""}</span>
              </div>
              <span className="font-bold">
                {packConfig.fixedPrice
                  ? formatPrice(packConfig.fixedPrice)
                  : formatPrice(cartTotal)}
              </span>
            </div>
          </Button>
        </motion.div>
      )}

      <Footer />
    </div>
  )
}

interface ProductCardProps {
  product: Product
  packStyle: typeof PACK_STYLES.basique
  packId: PackType
  canAddMore: boolean
  quantity: number
  onAdd: () => void
  onRemove: () => void
  isWishlisted: boolean
  onToggleWishlist: () => void
}

function ProductCard({
  product,
  packStyle,
  packId,
  canAddMore,
  quantity,
  onAdd,
  onRemove,
  isWishlisted,
  onToggleWishlist,
}: ProductCardProps) {
  const finalPrice = product.isPromo
    ? Math.round(product.price * (1 - product.promoPercent / 100))
    : product.price

  const inCart = quantity > 0

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="group"
    >
      <div
        className={cn(
          "relative bg-card rounded-2xl border overflow-hidden transition-all",
          inCart && `ring-2 ${packStyle.ring}`,
          "hover:shadow-lg"
        )}
      >
        {/* Image */}
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover transition-transform group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
          />

          {/* Badges */}
          <div className="absolute top-2 left-2 flex flex-col gap-1">
            {product.isNew && (
              <Badge className="bg-pink-500 text-white text-xs">Nouveau</Badge>
            )}
            {product.isPromo && (
              <Badge className="bg-red-500 text-white text-xs">
                -{product.promoPercent}%
              </Badge>
            )}
            {product.isBestseller && (
              <Badge className="bg-amber-500 text-white text-xs">
                <Sparkles className="w-3 h-3 mr-1" />
                Top
              </Badge>
            )}
          </div>

          {/* Wishlist button */}
          <button
            onClick={(e) => {
              e.preventDefault()
              onToggleWishlist()
            }}
            className={cn(
              "absolute top-2 right-2 p-2 rounded-full bg-white/80 dark:bg-black/50 backdrop-blur transition-colors",
              isWishlisted ? "text-red-500" : "text-muted-foreground hover:text-red-500"
            )}
          >
            <Heart className={cn("w-4 h-4", isWishlisted && "fill-current")} />
          </button>

          {/* Quantity badge if in cart */}
          {inCart && (
            <div
              className={cn(
                "absolute bottom-2 right-2 w-7 h-7 rounded-full flex items-center justify-center text-white text-sm font-bold",
                packStyle.bg
              )}
            >
              {quantity}
            </div>
          )}
        </div>

        {/* Content */}
        <div className="p-3">
          <p className="text-xs text-muted-foreground capitalize mb-1">
            {product.category}
          </p>
          <h3 className="font-medium text-sm text-foreground line-clamp-1 mb-1">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground mb-2">Taille: {product.size}</p>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            {packId === "caviar" ? (
              <>
                <span className="font-bold text-foreground">{formatPrice(finalPrice)}</span>
                {product.isPromo && (
                  <span className="text-xs text-muted-foreground line-through">
                    {formatPrice(product.price)}
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs text-muted-foreground">
                Inclus dans le pack
              </span>
            )}
          </div>

          {/* Add/Remove buttons */}
          {inCart ? (
            <div className="flex items-center justify-between gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                onClick={onRemove}
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="font-medium text-sm">{quantity}</span>
              <Button
                variant="outline"
                size="icon"
                className={cn("h-8 w-8", packStyle.accent)}
                onClick={onAdd}
                disabled={!canAddMore && packId !== "caviar"}
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          ) : (
            <Button
              onClick={onAdd}
              disabled={!canAddMore && packId !== "caviar"}
              className={cn("w-full h-8 text-sm", packStyle.bg, "text-white hover:opacity-90")}
            >
              {canAddMore || packId === "caviar" ? (
                <>
                  <Plus className="w-3 h-3 mr-1" />
                  Ajouter
                </>
              ) : (
                "Limite atteinte"
              )}
            </Button>
          )}
        </div>
      </div>
    </motion.div>
  )
}
