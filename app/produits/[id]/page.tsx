"use client";

import { use } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Heart,
  ShoppingCart,
  Package,
  Tag,
  Star,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { toast } from "sonner";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { ProductCard } from "@/components/cards/ProductCard";
import { useAdminStore, useWishlistStore } from "@/lib/store/store";
import { formatPrice, PACK_CONFIGS } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const { products, addToCart } = useAdminStore();
  const { toggle, isWishlisted } = useWishlistStore();
  const router = useRouter();

  const product = products.find((p) => p.id === id);
  const related = products
    .filter((p) => p.id !== id && p.pack_type === product?.pack_type)
    .slice(0, 4);

  if (!product) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex flex-col items-center justify-center gap-4">
          <p className="text-muted-foreground">Produit introuvable.</p>
          <Link
            href="/produits"
            className="text-primary font-semibold hover:underline"
          >
            Retour aux produits
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  const packConfig = PACK_CONFIGS[product.pack_type];
  const displayPrice = product.isPromo
    ? product.price * (1 - product.promoPercent / 100)
    : product.price;
  const wishlisted = isWishlisted(product.id);
  const canBuyIndividually = product.soldIndividually;
  const individualPrice = product.individualPrice || displayPrice;

  const handleAddToCart = (asIndividual = false) => {
    // Si achat individuel et disponible
    if (asIndividual && canBuyIndividually) {
      const productWithIndividualPrice = {
        ...product,
        price: individualPrice,
      };
      const result = addToCart(productWithIndividualPrice);
      if (result.success) {
        toast.success(result.message, {
          description: "Achat individuel",
        });
      } else {
        toast.error(result.message);
      }
    } else {
      // Achat via pack
      const result = addToCart(product);
      if (result.success) {
        toast.success(result.message, {
          description: `Pack: ${packConfig.label}`,
        });
      } else {
        toast.error(result.message);
      }
    }
  };

  const handleWishlist = () => {
    toggle(product);
    toast.success(
      wishlisted
        ? "Retiré des favoris"
        : `${product.name} ajouté aux favoris !`,
    );
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-primary transition-colors">
            Accueil
          </Link>
          <span>/</span>
          <Link
            href="/produits"
            className="hover:text-primary transition-colors"
          >
            Produits
          </Link>
          <span>/</span>
          <span className="text-foreground font-medium">{product.name}</span>
        </div>

        {/* Product */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-secondary/30 border border-border">
              {product.image ? (
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                  <Package className="w-24 h-24" />
                </div>
              )}
              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.isNew && (
                  <span className="bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                    NOUVEAU
                  </span>
                )}
                {product.isPromo && (
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Zap className="w-3 h-3" /> -{product.promoPercent}%
                  </span>
                )}
                {product.isBestseller && (
                  <span className="bg-amber-400 text-amber-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Star className="w-3 h-3" /> BEST-SELLER
                  </span>
                )}
              </div>
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col"
          >
            {/* Pack badge */}
            <span
              className={cn(
                "text-xs font-bold px-3 py-1 rounded-full border inline-flex items-center gap-1.5 w-fit mb-4",
                packConfig.color,
              )}
            >
              <Package className="w-3 h-3" />
              {packConfig.label}
            </span>

            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-foreground mb-2 text-balance">
              {product.name}
            </h1>
            <div className="flex items-center gap-2 mb-4">
              <span className="flex items-center gap-0.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star
                    key={s}
                    className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                  />
                ))}
              </span>
              <span className="text-xs text-muted-foreground">(128 avis)</span>
            </div>

            {/* Price */}
            <div className="flex items-end gap-3 mb-4">
              <span className="font-bold text-3xl text-primary">
                {formatPrice(displayPrice)}
              </span>
              {product.isPromo && (
                <span className="text-lg text-muted-foreground line-through pb-0.5">
                  {formatPrice(product.price)}
                </span>
              )}
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mb-6">
              {product.description}
            </p>

            {/* Info pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              <span className="flex items-center gap-1.5 text-xs bg-secondary px-3 py-1.5 rounded-full font-medium">
                <Tag className="w-3 h-3 text-muted-foreground" />
                Taille: {product.size}
              </span>
              <span className="flex items-center gap-1.5 text-xs bg-secondary px-3 py-1.5 rounded-full font-medium">
                <Package className="w-3 h-3 text-muted-foreground" />
                {product.category}
              </span>
              <span
                className={cn(
                  "flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full font-medium",
                  product.stock <= 3
                    ? "bg-red-100 text-red-700"
                    : "bg-green-100 text-green-700",
                )}
              >
                <CheckCircle2 className="w-3 h-3" />
                {product.stock <= 3
                  ? `Plus que ${product.stock} en stock !`
                  : "En stock"}
              </span>
            </div>

            {/* Pack info */}
            <div
              className={cn(
                "rounded-2xl border p-4 mb-6 text-sm",
                packConfig.color,
              )}
            >
              <p className="font-semibold mb-1">{packConfig.label}</p>
              <p className="text-xs opacity-80">{packConfig.description}</p>
            </div>

            {/* Actions */}
            <div className="space-y-3">
              {/* Option 1: Achat individuel */}
              {canBuyIndividually && (
                <div className="rounded-2xl border-2 border-pink-200 bg-pink-50 p-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-full bg-pink-100 flex items-center justify-center">
                        <ShoppingCart className="w-4 h-4 text-pink-600" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-gray-900">
                          Achat individuel
                        </p>
                        <p className="text-xs text-gray-500">
                          Sans engagement pack
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-pink-600">
                        {formatPrice(individualPrice)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddToCart(true)}
                    className="w-full flex items-center justify-center gap-2 bg-pink-500 text-white font-bold py-3 rounded-xl hover:bg-pink-600 transition-colors"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Ajouter au panier (individuel)
                  </button>
                </div>
              )}

              {/* Option 2: Via le pack */}
              <div
                className={cn(
                  "rounded-2xl border-2 p-4",
                  packConfig.color.replace("text-", "border-").split(" ")[0],
                )}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center",
                        packConfig.color.split(" ")[1],
                      )}
                    >
                      <Package
                        className={cn(
                          "w-4 h-4",
                          packConfig.color.split(" ")[0],
                        )}
                      />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-gray-900">
                        {packConfig.label}
                      </p>
                      <p className="text-xs text-gray-500">
                        {packConfig.maxItems
                          ? `Max ${packConfig.maxItems} articles`
                          : "Articles illimités"}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-bold text-gray-900">
                      {packConfig.fixedPrice
                        ? formatPrice(packConfig.fixedPrice)
                        : "Prix réel"}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => handleAddToCart(false)}
                  className={cn(
                    "w-full flex items-center justify-center gap-2 font-bold py-3 rounded-xl transition-colors",
                    packConfig.color.split(" ")[0] === "text-green-700"
                      ? "bg-green-600 text-white hover:bg-green-700"
                      : packConfig.color.split(" ")[0] === "text-blue-700"
                        ? "bg-blue-600 text-white hover:bg-blue-700"
                        : "bg-amber-500 text-white hover:bg-amber-600",
                  )}
                >
                  <ShoppingCart className="w-4 h-4" />
                  Ajouter au panier (pack)
                </button>
              </div>
            </div>

            {/* Wishlist button */}
            <button
              onClick={handleWishlist}
              className="w-full p-3.5 rounded-2xl border border-border hover:bg-secondary transition-colors"
              aria-label="Ajouter aux favoris"
            >
              <div className="flex items-center justify-center gap-2">
                <Heart
                  className={cn(
                    "w-5 h-5 transition-colors",
                    wishlisted
                      ? "fill-red-500 text-red-500"
                      : "text-foreground/60",
                  )}
                />
                <span className="text-sm font-medium">
                  {wishlisted ? "Retirer des favoris" : "Ajouter aux favoris"}
                </span>
              </div>
            </button>
          </motion.div>
        </div>

        {/* Related products */}
        {related.length > 0 && (
          <div className="mt-16">
            <h2 className="font-serif font-bold text-xl mb-5">
              Produits similaires du {packConfig.label}
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
