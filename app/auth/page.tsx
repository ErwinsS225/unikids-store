"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Baby,
  Eye,
  EyeOff,
  Mail,
  Lock,
  User,
  Phone,
  ArrowLeft,
} from "lucide-react";
import { toast } from "sonner";
import { useAuthStore, useStore } from "@/lib/store/store";

type Mode = "login" | "register";

export default function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ redirect?: string; phone?: string }>;
}) {
  const [mode, setMode] = useState<Mode>("login");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const { login, register } = useAuthStore();
  const { setPendingOrder } = useStore();

  // Form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");

  // Resolve searchParams
  const params = use(searchParams);

  // Gérer la redirection et le numéro de téléphone pré-rempli
  useEffect(() => {
    const redirect = params.redirect;
    const phoneParam = params.phone;

    if (phoneParam) {
      setPhone(phoneParam);
    }
  }, [params]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600)); // simulate async

    if (mode === "login") {
      const result = login(email, password);
      if (result.success) {
        toast.success(result.message);

        // Vérifier s'il y a un paiement Wave en attente
        const wavePaymentData = localStorage.getItem("wave-payment-data");
        if (wavePaymentData) {
          const data = JSON.parse(wavePaymentData);
          setPendingOrder(data.order);
          localStorage.removeItem("wave-payment-data");
          router.push("/paiement/wave");
        } else {
          router.push("/");
        }
      } else {
        toast.error(result.message);
      }
    } else {
      if (!name || !email || !password || !phone) {
        toast.error("Veuillez remplir tous les champs.");
        setLoading(false);
        return;
      }
      const result = register(name, email, password, phone);
      if (result.success) {
        toast.success(result.message);

        // Vérifier s'il y a un paiement Wave en attente
        const wavePaymentData = localStorage.getItem("wave-payment-data");
        if (wavePaymentData) {
          const data = JSON.parse(wavePaymentData);
          setPendingOrder(data.order);
          localStorage.removeItem("wave-payment-data");
          router.push("/paiement/wave");
        } else {
          router.push("/");
        }
      } else {
        toast.error(result.message);
      }
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-secondary/40 flex flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-md">
        {/* Back */}
        <Link
          href="/"
          className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground mb-6 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Retour à l&apos;accueil
        </Link>

        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <Baby className="w-7 h-7 text-primary" />
          <span className="font-serif font-bold text-xl text-primary">
            Unikids Store CI
          </span>
        </div>

        <div className="bg-card rounded-3xl border border-border shadow-sm overflow-hidden">
          {/* Tabs */}
          <div className="flex border-b border-border">
            {(["login", "register"] as Mode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-4 text-sm font-bold transition-colors ${
                  mode === m
                    ? "text-primary border-b-2 border-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {m === "login" ? "Connexion" : "Inscription"}
              </button>
            ))}
          </div>

          <div className="p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={mode}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                {/* Heading */}
                <h1 className="font-serif font-bold text-xl text-foreground mb-1">
                  {mode === "login" ? "Bon retour !" : "Créez votre compte"}
                </h1>
                <p className="text-sm text-muted-foreground mb-6">
                  {mode === "login"
                    ? "Connectez-vous pour accéder à vos commandes et favoris."
                    : "Rejoignez Unikids Store CI et bénéficiez d'offres exclusives."}
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name (register only) */}
                  {mode === "register" && (
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="text"
                        placeholder="Votre prénom et nom"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                        required
                      />
                    </div>
                  )}

                  {/* Email */}
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="email"
                      placeholder="Adresse e-mail"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                      required
                    />
                  </div>

                  {/* Phone (register only) */}
                  {mode === "register" && (
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <input
                        type="tel"
                        placeholder="Numéro de téléphone"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                      />
                    </div>
                  )}

                  {/* Password */}
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type={showPassword ? "text" : "password"}
                      placeholder="Mot de passe"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="w-full pl-10 pr-10 py-3 rounded-xl border border-border bg-secondary/40 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label="Afficher/masquer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>

                  {/* Demo hint */}
                  {mode === "login" && (
                    <p className="text-xs text-muted-foreground bg-secondary/60 rounded-xl px-3 py-2">
                      <span className="font-semibold">Démo :</span>{" "}
                      aminata@example.com / password123 (Admin)
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-primary-foreground font-bold py-3 rounded-xl hover:bg-primary/90 transition-colors disabled:opacity-60 text-sm"
                  >
                    {loading
                      ? "Chargement..."
                      : mode === "login"
                        ? "Se connecter"
                        : "Créer mon compte"}
                  </button>
                </form>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
