"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  Phone,
  MapPin,
  CreditCard,
  CheckCircle2,
  Package,
  Truck,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { useStore } from "@/lib/store/store";
import { PACK_CONFIGS, formatPrice, getEffectivePrice } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

const PACK_STYLES = {
  basique: {
    bg: "bg-green-600",
    accent: "text-green-600",
  },
  debout: {
    bg: "bg-blue-600",
    accent: "text-blue-600",
  },
  caviar: {
    bg: "bg-amber-500",
    accent: "text-amber-600",
  },
};

const PAYMENT_METHODS = [
  {
    id: "wave",
    name: "Wave Money",
    description: "Paiement mobile sécurisé avec Wave",
    icon: Smartphone,
    color: "text-[#1DC4FF]",
    bgColor: "bg-[#1DC4FF]/10",
  },
  {
    id: "cod",
    name: "Paiement à la livraison",
    description: "Payez en espèces lors de la réception",
    icon: Truck,
    color: "text-green-600",
    bgColor: "bg-green-600/10",
  },
  {
    id: "momo",
    name: "Mobile Money",
    description: "Orange Money, MTN Money",
    icon: Smartphone,
    color: "text-orange-600",
    bgColor: "bg-orange-600/10",
  },
];

const DELIVERY_ZONES = [
  { id: "abidjan", name: "Abidjan", price: 0 },
  { id: "banlieue", name: "Banlieue d'Abidjan", price: 1500 },
  { id: "interieur", name: "Intérieur du pays", price: 3000 },
];

export default function CheckoutPage() {
  const router = useRouter();
  const {
    cart,
    selectedPack,
    user,
    isAuthenticated,
    clearCart,
    getTotalCartItems,
    setPendingOrder,
  } = useStore();

  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    address: "",
    city: "Abidjan",
    deliveryZone: "abidjan",
    notes: "",
    paymentMethod: "cod",
  });

  const totalItems = getTotalCartItems();
  const packConfig = selectedPack ? PACK_CONFIGS[selectedPack] : null;
  const packStyle = selectedPack ? PACK_STYLES[selectedPack] : null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0,
  );
  const effectivePrice = selectedPack
    ? getEffectivePrice(cart, selectedPack)
    : subtotal;
  const deliveryFee =
    DELIVERY_ZONES.find((z) => z.id === formData.deliveryZone)?.price ?? 0;
  const total = effectivePrice + deliveryFee;

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async () => {
    // Si paiement Wave, sauvegarder la commande et rediriger
    if (formData.paymentMethod === "wave") {
      // Sauvegarder les informations de commande
      const orderData = {
        cart,
        total: finalTotal,
        customerInfo: formData,
      };
      setPendingOrder(orderData);
      localStorage.setItem("checkout-data", JSON.stringify(orderData));

      // Rediriger vers la page de paiement Wave
      router.push("/paiement/wave");
      return;
    }

    setIsSubmitting(true);
    // Simulate order submission for other payment methods
    await new Promise((resolve) => setTimeout(resolve, 2000));
    setOrderComplete(true);
    clearCart();
    setIsSubmitting(false);
  };

  if (cart.length === 0 && !orderComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 pb-16 text-center">
          <h1 className="text-2xl font-bold mb-4">Votre panier est vide</h1>
          <Link href="/packs">
            <Button>Découvrir nos packs</Button>
          </Link>
        </main>
        <Footer />
      </div>
    );
  }

  if (orderComplete) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 pt-24 pb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center py-16"
          >
            <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="font-serif text-3xl font-bold mb-3">
              Commande confirmée !
            </h1>
            <p className="text-muted-foreground mb-2">
              Merci pour votre commande. Nous vous contacterons bientôt pour
              confirmer la livraison.
            </p>
            <p className="text-sm text-muted-foreground mb-8">
              Un SMS de confirmation a été envoyé au {formData.phone}
            </p>
            <div className="space-y-3">
              <Link href="/">
                <Button className="w-full">Retour à l&apos;accueil</Button>
              </Link>
              <Link href="/packs">
                <Button variant="outline" className="w-full">
                  Continuer vos achats
                </Button>
              </Link>
            </div>
          </motion.div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 pt-24 pb-16">
        {/* Header */}
        <div className="mb-8">
          <Link
            href="/panier"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour au panier
          </Link>
          <h1 className="font-serif text-3xl font-bold">
            Finaliser la commande
          </h1>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center">
              <div
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center font-bold transition-colors",
                  step >= s ? (packStyle?.bg ?? "bg-primary") : "bg-muted",
                  step >= s ? "text-white" : "text-muted-foreground",
                )}
              >
                {step > s ? <CheckCircle2 className="w-5 h-5" /> : s}
              </div>
              {s < 3 && (
                <div
                  className={cn(
                    "w-16 h-1 mx-2 rounded-full transition-colors",
                    step > s ? (packStyle?.bg ?? "bg-primary") : "bg-muted",
                  )}
                />
              )}
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            {/* Step 1: Contact Info */}
            {step === 1 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-card border rounded-2xl p-6">
                  <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <User className="w-5 h-5" />
                    Informations de contact
                  </h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Nom complet *</Label>
                      <Input
                        id="fullName"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        placeholder="Ex: Aminata Koné"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Téléphone *</Label>
                      <Input
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+225 07 00 00 00"
                        required
                      />
                    </div>
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="email">Email (optionnel)</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        placeholder="votre@email.com"
                      />
                    </div>
                  </div>
                </div>

                <Button
                  onClick={() => setStep(2)}
                  className={cn("w-full py-6", packStyle?.bg, "text-white")}
                  disabled={!formData.fullName || !formData.phone}
                >
                  Continuer
                </Button>
              </motion.div>
            )}

            {/* Step 2: Delivery */}
            {step === 2 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-card border rounded-2xl p-6">
                  <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5" />
                    Adresse de livraison
                  </h2>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label>Zone de livraison *</Label>
                      <RadioGroup
                        value={formData.deliveryZone}
                        onValueChange={(val) =>
                          setFormData((prev) => ({
                            ...prev,
                            deliveryZone: val,
                          }))
                        }
                        className="space-y-2"
                      >
                        {DELIVERY_ZONES.map((zone) => (
                          <div
                            key={zone.id}
                            className={cn(
                              "flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-colors",
                              formData.deliveryZone === zone.id
                                ? "border-primary bg-primary/5"
                                : "hover:border-muted-foreground/50",
                            )}
                            onClick={() =>
                              setFormData((prev) => ({
                                ...prev,
                                deliveryZone: zone.id,
                              }))
                            }
                          >
                            <div className="flex items-center gap-3">
                              <RadioGroupItem value={zone.id} id={zone.id} />
                              <Label
                                htmlFor={zone.id}
                                className="cursor-pointer"
                              >
                                {zone.name}
                              </Label>
                            </div>
                            <span
                              className={cn(
                                "font-medium",
                                zone.price === 0 ? "text-green-600" : "",
                              )}
                            >
                              {zone.price === 0
                                ? "Gratuit"
                                : formatPrice(zone.price)}
                            </span>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="city">Ville / Commune *</Label>
                      <Input
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Ex: Cocody, Yopougon..."
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="address">Adresse complète *</Label>
                      <Textarea
                        id="address"
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Quartier, rue, repère..."
                        rows={3}
                        required
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="notes">Instructions de livraison</Label>
                      <Textarea
                        id="notes"
                        name="notes"
                        value={formData.notes}
                        onChange={handleInputChange}
                        placeholder="Instructions particulières..."
                        rows={2}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setStep(1)}
                    className="flex-1"
                  >
                    Retour
                  </Button>
                  <Button
                    onClick={() => setStep(3)}
                    className={cn("flex-1 py-6", packStyle?.bg, "text-white")}
                    disabled={!formData.address || !formData.city}
                  >
                    Continuer
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Step 3: Payment */}
            {step === 3 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="space-y-6"
              >
                <div className="bg-card border rounded-2xl p-6">
                  <h2 className="font-semibold text-lg mb-4 flex items-center gap-2">
                    <CreditCard className="w-5 h-5" />
                    Mode de paiement
                  </h2>

                  <RadioGroup
                    value={formData.paymentMethod}
                    onValueChange={(val) =>
                      setFormData((prev) => ({ ...prev, paymentMethod: val }))
                    }
                    className="space-y-3"
                  >
                    {PAYMENT_METHODS.map((method) => (
                      <div
                        key={method.id}
                        className={cn(
                          "flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors",
                          formData.paymentMethod === method.id
                            ? "border-primary bg-primary/5"
                            : "hover:border-muted-foreground/50",
                        )}
                        onClick={() =>
                          setFormData((prev) => ({
                            ...prev,
                            paymentMethod: method.id,
                          }))
                        }
                      >
                        <RadioGroupItem value={method.id} id={method.id} />
                        <method.icon className="w-6 h-6 text-muted-foreground" />
                        <div className="flex-1">
                          <Label
                            htmlFor={method.id}
                            className="cursor-pointer font-medium"
                          >
                            {method.name}
                          </Label>
                          <p className="text-sm text-muted-foreground">
                            {method.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </RadioGroup>
                </div>

                {/* Order Summary */}
                <div className="bg-card border rounded-2xl p-6">
                  <h2 className="font-semibold text-lg mb-4">
                    Vérification de la commande
                  </h2>

                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Client</span>
                      <span>{formData.fullName}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Téléphone</span>
                      <span>{formData.phone}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Livraison</span>
                      <span>
                        {formData.city}, {formData.address.substring(0, 30)}...
                      </span>
                    </div>
                  </div>

                  <Separator className="my-4" />

                  {/* Cart items preview */}
                  <div className="space-y-2 mb-4 max-h-40 overflow-y-auto">
                    {cart.slice(0, 3).map((item) => (
                      <div
                        key={item.product.id}
                        className="flex items-center gap-3 text-sm"
                      >
                        <div className="relative w-10 h-10 rounded overflow-hidden bg-muted">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <span className="flex-1 truncate">
                          {item.product.name}
                        </span>
                        <span className="text-muted-foreground">
                          x{item.quantity}
                        </span>
                      </div>
                    ))}
                    {cart.length > 3 && (
                      <p className="text-sm text-muted-foreground">
                        + {cart.length - 3} autres articles
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    onClick={() => setStep(2)}
                    className="flex-1"
                  >
                    Retour
                  </Button>
                  <Button
                    onClick={handleSubmit}
                    className={cn("flex-1 py-6", packStyle?.bg, "text-white")}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Traitement...
                      </span>
                    ) : (
                      `Confirmer - ${formatPrice(total)}`
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-card border rounded-2xl p-6 sticky top-24">
              <h2 className="font-serif text-xl font-bold mb-4">
                Votre commande
              </h2>

              {/* Pack badge */}
              {selectedPack && packConfig && (
                <Badge className={cn("mb-4", packStyle?.bg, "text-white")}>
                  <Package className="w-4 h-4 mr-1" />
                  {packConfig.label}
                </Badge>
              )}

              {/* Items preview */}
              <div className="space-y-3 mb-6 max-h-60 overflow-y-auto">
                {cart.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden bg-muted shrink-0">
                      {item.product.image ? (
                        <Image
                          src={item.product.image}
                          alt={item.product.name}
                          fill
                          className="object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                          <Package className="w-6 h-6" />
                        </div>
                      )}
                      <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-foreground text-background text-xs flex items-center justify-center">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {item.product.size}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <Separator className="my-4" />

              {/* Totals */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">
                    Sous-total ({totalItems} articles)
                  </span>
                  <span>{formatPrice(effectivePrice)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Livraison</span>
                  <span className={deliveryFee === 0 ? "text-green-600" : ""}>
                    {deliveryFee === 0 ? "Gratuite" : formatPrice(deliveryFee)}
                  </span>
                </div>
                <Separator className="my-2" />
                <div className="flex justify-between text-lg font-bold">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>

              {/* Trust badges */}
              <div className="mt-6 pt-6 border-t space-y-2">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Paiement 100% sécurisé</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Truck className="w-4 h-4" />
                  <span>Livraison sous 24-72h</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
