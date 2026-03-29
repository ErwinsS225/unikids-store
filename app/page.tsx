"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Sparkles,
  TrendingUp,
  Gift,
  Tag,
  ArrowRight,
  Check,
  Mail,
} from "lucide-react";
import { toast } from "sonner";
import { HeroSlider } from "@/components/sections/HeroSlider";
import { HorizontalScrollSection } from "@/components/sections/HorizontalScrollSection";
import { PackCard } from "@/components/cards/PackCard";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { useUIStore, useAdminStore } from "@/lib/store/store";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  const { hasSeenOnboarding } = useUIStore();
  const router = useRouter();
  const { products } = useAdminStore();
  const [email, setEmail] = useState("");
  const [newsletterStatus, setNewsletterStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  useEffect(() => {
    if (!hasSeenOnboarding) {
      router.push("/onboarding");
    }
  }, [hasSeenOnboarding, router]);

  const newProducts = products.filter((p) => p.isNew);
  const bestsellers = products.filter((p) => p.isBestseller);
  const promoProducts = products.filter((p) => p.isPromo);
  const packProducts = products.filter((p) => p.pack_type === "caviar");

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNewsletterStatus("loading");

    // Simulation d'envoi de la newsletter (à remplacer par un vrai backend)
    setTimeout(() => {
      setNewsletterStatus("success");
      toast.success("Merci pour votre inscription à notre newsletter ! 🎉");
      setEmail("");

      // Reset du statut après 3 secondes
      setTimeout(() => setNewsletterStatus("idle"), 3000);
    }, 1000);
  };

  return (
    <>
      <Navbar />
      <main className="min-h-screen">
        {/* Hero */}
        <HeroSlider />

        {/* Stats Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              {
                label: "Produits disponibles",
                value: `${products.length}+`,
                color: "text-primary",
              },
              {
                label: "Clients satisfaits",
                value: "2 000+",
                color: "text-green-600",
              },
              {
                label: "Livraisons effectuées",
                value: "5 000+",
                color: "text-blue-600",
              },
              {
                label: "Note moyenne",
                value: "4.9/5",
                color: "text-amber-600",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="bg-card rounded-2xl border border-border p-4 text-center"
              >
                <div className={`font-serif font-bold text-2xl ${stat.color}`}>
                  {stat.value}
                </div>
                <div className="text-xs text-muted-foreground mt-1">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Nouveautés */}
        <div className="mt-12">
          <HorizontalScrollSection
            title="Nouveautés"
            icon="👶"
            products={newProducts}
          />
        </div>

        {/* Meilleures ventes */}
        <div className="mt-12">
          <HorizontalScrollSection
            title="Meilleures ventes"
            icon="🔥"
            products={bestsellers}
          />
        </div>

        {/* Packs section */}
        <motion.section
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16"
        >
          <div className="text-center mb-8">
            <span className="inline-block bg-primary/10 text-primary text-sm font-bold px-3 py-1 rounded-full mb-3">
              Nos Formules
            </span>
            <h2 className="font-serif font-bold text-2xl sm:text-3xl text-foreground mb-2">
              Choisissez votre pack
            </h2>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Trois packs exclusifs pour s&apos;adapter à tous les budgets et
              toutes les envies.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <PackCard packType="basique" large />
            <PackCard packType="debout" large />
            <PackCard packType="caviar" large />
          </div>
        </motion.section>

        {/* Promotions */}
        <div className="mt-12">
          <HorizontalScrollSection
            title="Promotions"
            icon="💸"
            products={promoProducts}
          />
        </div>

        {/* Marketing Banner */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-8"
        >
          <div className="bg-primary rounded-3xl p-8 md:p-12 relative overflow-hidden">
            <div className="relative z-10 max-w-lg">
              <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-4">
                Offre limitée
              </span>
              <h2 className="font-serif font-bold text-2xl sm:text-3xl text-white mb-3 text-balance">
                Offre limitée — Stock limité !
              </h2>
              <p className="text-white/85 text-sm leading-relaxed mb-6">
                Ne manquez pas nos meilleures offres sur les packs bébé. Plus
                que quelques articles disponibles !
              </p>
              <Link
                href="/produits"
                className="inline-flex items-center gap-2 bg-white text-primary font-bold px-6 py-3 rounded-2xl hover:bg-white/90 transition-colors text-sm"
              >
                Acheter maintenant
              </Link>
            </div>
            {/* Decorative icons */}
            <div className="absolute right-8 top-1/2 -translate-y-1/2 hidden md:flex flex-col gap-4 opacity-20">
              <Sparkles className="w-16 h-16 text-white" />
              <Gift className="w-12 h-12 text-white" />
            </div>
          </div>
        </motion.section>

        {/* Why choose us */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4 mb-8"
        >
          <h2 className="font-serif font-bold text-2xl text-center mb-8">
            Pourquoi choisir Unikids Store CI ?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                icon: <Sparkles className="w-6 h-6 text-primary" />,
                title: "Qualité Premium",
                desc: "Matières certifiées douces pour la peau de bébé",
              },
              {
                icon: <Gift className="w-6 h-6 text-green-600" />,
                title: "Packs Exclusifs",
                desc: "Composez votre pack selon votre budget",
              },
              {
                icon: <TrendingUp className="w-6 h-6 text-blue-600" />,
                title: "Tendances Mode",
                desc: "Collections renouvelées régulièrement",
              },
              {
                icon: <Tag className="w-6 h-6 text-amber-600" />,
                title: "Prix Abordables",
                desc: "Tarifs adaptés au marché ivoirien",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-card rounded-2xl border border-border p-5 flex flex-col items-center text-center gap-3"
              >
                <div className="p-3 rounded-2xl bg-secondary">{item.icon}</div>
                <h3 className="font-bold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Newsletter Section */}
        <motion.section
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="py-20 px-4"
        >
          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-pink-500 via-purple-500 to-indigo-500 p-8 md:p-12 shadow-2xl">
              {/* Decorative circles */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative z-10 text-center space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-white text-sm font-medium">
                  <Sparkles className="w-4 h-4" />
                  <span>Restez informé</span>
                </div>

                <h2 className="text-3xl md:text-4xl font-bold text-white">
                  Inscrivez-vous à notre newsletter
                </h2>

                <p className="text-white/90 text-lg max-w-xl mx-auto">
                  Recevez nos dernières collections, offres exclusives et
                  conseils mode pour bébé. Profitez de{" "}
                  <span className="font-bold">-10%</span> sur votre première
                  commande !
                </p>

                <form
                  onSubmit={handleNewsletterSubmit}
                  className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
                >
                  <div className="flex-1 relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Votre adresse email"
                      className="w-full px-5 py-3.5 rounded-xl bg-white/95 backdrop-blur-sm text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
                      required
                    />
                  </div>
                  <Button
                    type="submit"
                    size="lg"
                    className="bg-gray-900 hover:bg-gray-800 text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl"
                  >
                    S'inscrire
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </form>

                <p className="text-white/70 text-xs">
                  🔒 Vos données sont sécurisées. Désinscription à tout moment.
                </p>

                {newsletterStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-2 text-green-200 bg-green-500/20 backdrop-blur-sm px-4 py-2 rounded-lg"
                  >
                    <Check className="w-4 h-4" />
                    <span>Merci pour votre inscription !</span>
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.section>
      </main>
      <Footer />
    </>
  );
}
