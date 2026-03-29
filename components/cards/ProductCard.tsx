"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useCartStore, useWishlistStore } from "@/lib/store/store";
import type { Product } from "@/lib/types";
import { formatPrice, PACK_CONFIGS } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  const { addToCart } = useCartStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);
  const packConfig = PACK_CONFIGS[product.pack_type];

  const displayPrice = product.isPromo
    ? product.price * (1 - product.promoPercent / 100)
    : product.price;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    const result = addToCart(product);
    if (result.success) {
      toast.success(result.message, {
        description: `Pack: ${packConfig.label}`,
      });
    } else {
      toast.error(result.message);
    }
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    toggle(product);
    if (wishlisted) {
      toast.info(`${product.name} retiré de la liste de souhaits`);
    } else {
      toast.success(`${product.name} ajouté à la liste de souhaits !`);
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      className={cn("group relative", className)}
    >
      <Link href={`/produits/${product.id}`}>
        <div className="bg-card rounded-2xl overflow-hidden shadow-sm border border-border hover:shadow-md transition-shadow">
          {/* Image */}
          <div className="relative aspect-square overflow-hidden bg-secondary/30">
            {product.image ? (
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              />
            ) : (
              <div className="flex items-center justify-center h-full w-full text-muted-foreground">
                <span className="text-xs text-center px-2">Pas d'image</span>
              </div>
            )}

            {/* Badges */}
            <div className="absolute top-2 left-2 flex flex-col gap-1">
              {product.isNew && (
                <span className="bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded-full">
                  NOUVEAU
                </span>
              )}
              {product.isPromo && (
                <span className="bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  <Zap className="w-2.5 h-2.5" />-{product.promoPercent}%
                </span>
              )}
              {product.isBestseller && (
                <span className="bg-amber-400 text-amber-900 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-0.5">
                  <Star className="w-2.5 h-2.5" />
                  TOP
                </span>
              )}
            </div>

            {/* Stock alert */}
            {product.stock <= 3 && (
              <div className="absolute bottom-2 left-2 right-2">
                <span className="bg-red-500/90 text-white text-[10px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 w-fit">
                  Plus que {product.stock} en stock !
                </span>
              </div>
            )}

            {/* Wishlist button */}
            <button
              onClick={handleWishlist}
              className="absolute top-2 right-2 p-1.5 rounded-full bg-white/90 dark:bg-card/90 shadow-sm hover:scale-110 transition-transform"
              aria-label="Ajouter aux favoris"
            >
              <Heart
                className={cn(
                  "w-4 h-4 transition-colors",
                  wishlisted
                    ? "fill-red-500 text-red-500"
                    : "text-foreground/50",
                )}
              />
            </button>
          </div>

          {/* Details */}
          <div className="p-3">
            {/* Pack badge */}
            {packConfig && (
              <span
                className={cn(
                  "text-[10px] font-bold px-2 py-0.5 rounded-full border inline-block mb-1.5",
                  packConfig.color,
                )}
              >
                {packConfig.badge}
              </span>
            )}

            <h3 className="font-bold text-sm text-foreground leading-tight text-balance line-clamp-2 mb-1">
              {product.name}
            </h3>
            <p className="text-xs text-muted-foreground mb-2">
              Taille: {product.size}
            </p>

            <div className="flex items-center justify-between gap-2">
              <div>
                <span className="font-bold text-primary text-sm">
                  {formatPrice(displayPrice)}
                </span>
                {product.isPromo && (
                  <span className="text-xs text-muted-foreground line-through ml-1">
                    {formatPrice(product.price)}
                  </span>
                )}
              </div>

              <button
                onClick={handleAddToCart}
                className="p-2 bg-primary text-primary-foreground rounded-xl hover:bg-primary/90 transition-colors flex-shrink-0"
                aria-label="Ajouter au panier"
              >
                <ShoppingCart className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
