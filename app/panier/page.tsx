"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ArrowLeft,
  Package,
  Tag,
  AlertCircle,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { toast } from "sonner";
import { useAdminStore } from "@/lib/store/store";
import { formatPrice, PACK_CONFIGS } from "@/lib/types";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function CartPage() {
  const router = useRouter();
  const { cart, removeFromCart, clearCart } = useAdminStore();
  const [updating, setUpdating] = useState<string | null>(null);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Group items by type (pack vs individual)
  const packItems = cart.filter((item) => !item.product.soldIndividually);
  const individualItems = cart.filter((item) => item.product.soldIndividually);

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setUpdating(productId);
    // Quantity update logic would be implemented here
    setTimeout(() => setUpdating(null), 300);
  };

  const handleRemove = (productId: string, productName: string) => {
    removeFromCart(productId);
    toast.success(`${productName} retiré du panier`);
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      toast.error("Votre panier est vide");
      return;
    }
    router.push("/checkout");
  };

  if (cart.length === 0) {
    return (
      <>
        <Navbar />
        <main className="min-h-screen bg-background">
          <div className="max-w-4xl mx-auto px-4 py-16">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l'accueil
            </Link>

            <div className="text-center py-16">
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                <ShoppingCart className="w-12 h-12 text-muted-foreground" />
              </div>
              <h1 className="font-serif text-3xl font-bold mb-3">
                Votre panier est vide
              </h1>
              <p className="text-muted-foreground mb-8 max-w-md mx-auto">
                Découvrez nos packs exclusifs et nos articles en vente
                individuelle pour bébé
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/packs">
                  <Button size="lg" className="w-full sm:w-auto">
                    Découvrir les packs
                  </Button>
                </Link>
                <Link href="/produits">
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Voir les produits
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-background">
        <div className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour à l'accueil
            </Link>
            <h1 className="font-serif text-3xl font-bold flex items-center gap-3">
              <ShoppingCart className="w-8 h-8" />
              Mon Panier
              <Badge variant="secondary" className="ml-2">
                {totalItems} articles
              </Badge>
            </h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {/* Individual Items */}
              {individualItems.length > 0 && (
                <div>
                  <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <Tag className="w-5 h-5 text-pink-600" />
                    Achats individuels ({individualItems.length})
                  </h2>
                  <div className="space-y-3">
                    {individualItems.map((item) => (
                      <CartItem
                        key={item.product.id}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemove}
                        updating={updating === item.product.id}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Pack Items */}
              {packItems.length > 0 && (
                <div>
                  <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-blue-600" />
                    Packs ({packItems.length})
                  </h2>
                  <div className="space-y-3">
                    {packItems.map((item) => (
                      <CartItem
                        key={item.product.id}
                        item={item}
                        onUpdateQuantity={handleUpdateQuantity}
                        onRemove={handleRemove}
                        updating={updating === item.product.id}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Clear Cart */}
              <Button
                variant="ghost"
                onClick={() => {
                  if (confirm("Voulez-vous vraiment vider votre panier ?")) {
                    clearCart();
                    toast.success("Panier vidé");
                  }
                }}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Vider le panier
              </Button>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-card border rounded-2xl p-6 sticky top-24">
                <h2 className="font-semibold text-lg mb-4">
                  Résumé de la commande
                </h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {totalItems} article(s)
                    </span>
                    <span>{formatPrice(cartTotal)}</span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold">Sous-total</span>
                    <span className="font-semibold">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-muted-foreground">Livraison</span>
                    <span className="text-green-600 font-medium">
                      Calculée au checkout
                    </span>
                  </div>
                </div>

                <div className="border-t pt-4 mb-6">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-lg">Total</span>
                    <span className="font-bold text-2xl text-primary">
                      {formatPrice(cartTotal)}
                    </span>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  className="w-full mb-3 bg-primary hover:bg-primary/90"
                  size="lg"
                >
                  Passer la commande
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>

                <div className="space-y-2 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Paiement sécurisé</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Livraison à domicile</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Retour gratuit sous 7 jours</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

// Cart Item Component
function CartItem({
  item,
  onUpdateQuantity,
  onRemove,
  updating,
}: {
  item: any;
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string, name: string) => void;
  updating: boolean;
}) {
  const isIndividual = item.product.soldIndividually;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -100 }}
      className="bg-card border rounded-xl p-4 flex gap-4"
    >
      {/* Image */}
      <div className="relative w-24 h-24 rounded-lg overflow-hidden bg-muted shrink-0">
        {item.product.image ? (
          <Image
            src={item.product.image}
            alt={item.product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <Package className="w-8 h-8" />
          </div>
        )}
        {item.product.isPromo && (
          <Badge className="absolute top-1 left-1 bg-red-500 text-white text-xs">
            -{item.product.promoPercent}%
          </Badge>
        )}
      </div>

      {/* Details */}
      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              {isIndividual ? (
                <Badge
                  variant="outline"
                  className="text-xs bg-pink-50 text-pink-700 border-pink-200"
                >
                  Individuel
                </Badge>
              ) : (
                <Badge
                  variant="outline"
                  className="text-xs bg-blue-50 text-blue-700 border-blue-200"
                >
                  Pack {item.product.pack_type}
                </Badge>
              )}
            </div>
            <h3 className="font-medium text-foreground line-clamp-1">
              {item.product.name}
            </h3>
            <p className="text-xs text-muted-foreground">
              Taille: {item.product.size ?? "Unique"} • {item.product.category}
            </p>
          </div>
          <button
            onClick={() => onRemove(item.product.id, item.product.name)}
            className="p-2 hover:bg-destructive/10 rounded-lg transition-colors"
          >
            <Trash2 className="w-4 h-4 text-destructive" />
          </button>
        </div>

        <div className="flex items-center justify-between">
          {/* Quantity */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onUpdateQuantity(item.product.id, -1)}
              disabled={updating || item.quantity <= 1}
              className="p-1.5 rounded-lg border hover:bg-secondary transition-colors disabled:opacity-50"
            >
              <Minus className="w-3 h-3" />
            </button>
            <span className="w-8 text-center font-medium">{item.quantity}</span>
            <button
              onClick={() => onUpdateQuantity(item.product.id, 1)}
              disabled={updating}
              className="p-1.5 rounded-lg border hover:bg-secondary transition-colors disabled:opacity-50"
            >
              <Plus className="w-3 h-3" />
            </button>
          </div>

          {/* Price */}
          <div className="text-right">
            <p className="font-bold text-lg text-primary">
              {formatPrice(item.product.price * item.quantity)}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatPrice(item.product.price)} / unité
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
