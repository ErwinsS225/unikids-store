"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  Smartphone,
  CheckCircle2,
  AlertCircle,
  ArrowLeft,
  Wallet,
  Phone,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { useStore, useAuthStore } from "@/lib/store/store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";

export default function PaymentWavePage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; phone?: string }>;
}) {
  const router = useRouter();
  const { pendingOrder, setPendingOrder, clearCart } = useStore();
  const { isAuthenticated } = useAuthStore();

  const [phoneNumber, setPhoneNumber] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentStep, setPaymentStep] = useState<
    "phone" | "confirm" | "success"
  >("phone");
  const [showLoginModal, setShowLoginModal] = useState(false);

  // Resolve searchParams
  const params = use(searchParams);

  // Récupérer la commande en attente
  useEffect(() => {
    if (!pendingOrder && !isAuthenticated) {
      // Sauvegarder les données du checkout si disponibles
      const checkoutData = localStorage.getItem("checkout-data");
      if (checkoutData) {
        const data = JSON.parse(checkoutData);
        setPendingOrder(data);
      } else {
        router.push("/panier");
      }
    } else if (!pendingOrder && isAuthenticated) {
      router.push("/checkout");
    }
  }, [pendingOrder, isAuthenticated, router, setPendingOrder]);

  const handleWavePayment = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      toast.error("Veuillez entrer un numéro de téléphone valide");
      return;
    }

    // Vérifier si l'utilisateur est connecté
    if (!isAuthenticated) {
      // Sauvegarder les informations de paiement
      localStorage.setItem(
        "wave-payment-data",
        JSON.stringify({
          phoneNumber,
          order: pendingOrder,
        }),
      );
      // Rediriger vers l'inscription
      router.push(`/auth?redirect=/paiement/wave&phone=${phoneNumber}`);
      return;
    }

    setIsProcessing(true);

    // Simulation du paiement Wave (à remplacer par l'API Wave réelle)
    setTimeout(() => {
      setIsProcessing(false);
      setPaymentStep("confirm");

      // Simulation de la confirmation après 3 secondes
      setTimeout(() => {
        setPaymentStep("success");
        toast.success("Paiement Wave réussi ! 🎉");
        clearCart();
        setPendingOrder(null);
        localStorage.removeItem("wave-payment-data");
        localStorage.removeItem("checkout-data");

        // Redirection vers confirmation après 2 secondes
        setTimeout(() => {
          router.push("/commande-confirmee");
        }, 2000);
      }, 3000);
    }, 1500);
  };

  if (!pendingOrder && !isAuthenticated) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <AlertCircle className="w-16 h-16 mx-auto text-amber-500 mb-4" />
            <h1 className="text-2xl font-bold mb-2">
              Aucune commande en attente
            </h1>
            <p className="text-muted-foreground mb-4">
              Veuillez d'abord remplir votre panier
            </p>
            <Button onClick={() => router.push("/panier")}>
              Retour au panier
            </Button>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-2xl mx-auto px-4 py-12">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <Link
              href="/checkout"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour au paiement
            </Link>

            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-16 h-16 rounded-2xl bg-[#1DC4FF] flex items-center justify-center">
                <Wallet className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Paiement Wave
                </h1>
                <p className="text-sm text-gray-500">
                  Paiement mobile sécurisé
                </p>
              </div>
            </div>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border p-6 mb-6"
          >
            <h2 className="font-semibold text-lg mb-4">
              Résumé de la commande
            </h2>
            <div className="space-y-2 mb-4">
              {pendingOrder?.cart.map((item) => (
                <div
                  key={item.product.id}
                  className="flex justify-between text-sm"
                >
                  <span className="text-gray-600">
                    {item.quantity}x {item.product.name}
                  </span>
                  <span className="font-medium">
                    {(item.product.price * item.quantity).toLocaleString()} FCFA
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t pt-4">
              <div className="flex justify-between items-center">
                <span className="font-semibold">Total à payer</span>
                <span className="text-2xl font-bold text-[#1DC4FF]">
                  {pendingOrder?.total.toLocaleString()} FCFA
                </span>
              </div>
            </div>
          </motion.div>

          {/* Payment Steps */}
          {paymentStep === "phone" && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl shadow-sm border p-6"
            >
              <div className="space-y-4">
                <div>
                  <Label htmlFor="phone" className="text-base font-semibold">
                    Numéro Wave
                  </Label>
                  <div className="relative mt-2">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="07 07 07 07 07"
                      value={phoneNumber}
                      onChange={(e) =>
                        setPhoneNumber(e.target.value.replace(/\D/g, ""))
                      }
                      className="pl-10 text-lg"
                      maxLength={10}
                    />
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Entrez votre numéro de téléphone lié à votre compte Wave
                  </p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                  <div className="flex items-start gap-3">
                    <Smartphone className="w-5 h-5 text-blue-600 mt-0.5" />
                    <div className="text-sm">
                      <p className="font-semibold text-blue-900 mb-1">
                        Comment ça marche ?
                      </p>
                      <ol className="text-blue-700 space-y-1 list-decimal list-inside">
                        <li>Entrez votre numéro Wave</li>
                        <li>
                          Vous recevrez une notification sur votre téléphone
                        </li>
                        <li>Confirmez le paiement dans l'appli Wave</li>
                        <li>Entrez votre code secret Wave</li>
                      </ol>
                    </div>
                  </div>
                </div>

                <Button
                  onClick={handleWavePayment}
                  disabled={isProcessing || phoneNumber.length < 10}
                  className="w-full bg-[#1DC4FF] hover:bg-[#1AB3E6] text-white font-bold py-4 text-lg"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Traitement en cours...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Wallet className="w-5 h-5" />
                      Payer avec Wave
                    </span>
                  )}
                </Button>

                {!isAuthenticated && (
                  <p className="text-xs text-center text-gray-500">
                    Vous serez redirigé vers l'inscription pour finaliser votre
                    commande
                  </p>
                )}
              </div>
            </motion.div>
          )}

          {paymentStep === "confirm" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-sm border p-8 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-[#1DC4FF]/10 mx-auto mb-4 flex items-center justify-center">
                <Smartphone className="w-10 h-10 text-[#1DC4FF]" />
              </div>
              <h2 className="text-xl font-bold mb-2">
                Vérifiez votre téléphone
              </h2>
              <p className="text-gray-600 mb-6">
                Une notification de paiement vous a été envoyée sur votre
                téléphone.
              </p>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
                <p className="text-sm text-blue-800">
                  <strong>Numéro :</strong> {phoneNumber}
                </p>
                <p className="text-sm text-blue-800 mt-1">
                  <strong>Montant :</strong>{" "}
                  {pendingOrder?.total.toLocaleString()} FCFA
                </p>
              </div>
              <div className="mt-6 flex items-center justify-center gap-2 text-gray-500">
                <span className="w-2 h-2 bg-[#1DC4FF] rounded-full animate-pulse" />
                En attente de confirmation...
              </div>
            </motion.div>
          )}

          {paymentStep === "success" && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-2xl shadow-sm border p-8 text-center"
            >
              <div className="w-20 h-20 rounded-full bg-green-100 mx-auto mb-4 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <h2 className="text-xl font-bold mb-2">Paiement réussi !</h2>
              <p className="text-gray-600">
                Votre commande a été confirmée. Vous recevrez un email de
                confirmation.
              </p>
              <div className="mt-6">
                <p className="text-sm text-gray-500">Redirection en cours...</p>
              </div>
            </motion.div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
