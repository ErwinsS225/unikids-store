// Types for the entire application

export type PackType = "basique" | "debout" | "caviar"

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  size: string
  image: string
  pack_type: PackType
  isNew: boolean
  isBestseller: boolean
  isPromo: boolean
  promoPercent: number
  stock: number
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface User {
  id: string
  name: string
  email: string
  password: string
  role: "admin" | "user"
  phone: string
  createdAt: string
}

export interface PackConfig {
  type: PackType
  label: string
  description: string
  maxItems: number | null
  fixedPrice: number | null
  minTotal: number | null
  color: string
  badge: string
}

export const PACK_CONFIGS: Record<PackType, PackConfig> = {
  basique: {
    type: "basique",
    label: "Pack Basique",
    description: "Jusqu'à 10 articles au prix fixe de 12 500 FCFA",
    maxItems: 10,
    fixedPrice: 12500,
    minTotal: null,
    color: "text-green-700 bg-green-100 border-green-200",
    badge: "BASIQUE",
  },
  debout: {
    type: "debout",
    label: "Pack Debout",
    description: "Jusqu'à 10 articles au prix fixe de 16 500 FCFA",
    maxItems: 10,
    fixedPrice: 16500,
    minTotal: null,
    color: "text-blue-700 bg-blue-100 border-blue-200",
    badge: "DEBOUT",
  },
  caviar: {
    type: "caviar",
    label: "Pack Caviar",
    description: "Articles illimités, prix réels, minimum 20 000 FCFA",
    maxItems: null,
    fixedPrice: null,
    minTotal: 20000,
    color: "text-amber-700 bg-amber-100 border-amber-200",
    badge: "CAVIAR",
  },
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat("fr-FR").format(price) + " FCFA"
}

export function getEffectivePrice(
  items: CartItem[],
  packType: PackType | null
): number {
  if (!packType) return 0
  const config = PACK_CONFIGS[packType]
  if (config.fixedPrice !== null) {
    return config.fixedPrice
  }
  // caviar: sum of real prices
  return items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  )
}

export function getTotalItems(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0)
}

export function validatePack(
  items: CartItem[],
  packType: PackType
): { valid: boolean; message: string } {
  const config = PACK_CONFIGS[packType]
  const totalItems = getTotalItems(items)

  if (config.maxItems !== null && totalItems > config.maxItems) {
    return {
      valid: false,
      message: `Le Pack ${config.label} est limité à ${config.maxItems} articles. Vous avez ${totalItems} articles.`,
    }
  }

  if (packType === "caviar") {
    const total = getEffectivePrice(items, packType)
    if (total < (config.minTotal ?? 0)) {
      return {
        valid: false,
        message: `Le Pack Caviar requiert un minimum de ${formatPrice(config.minTotal ?? 0)}. Votre total est de ${formatPrice(total)}.`,
      }
    }
  }

  return { valid: true, message: "" }
}
