"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Baby } from "lucide-react";
import { useUIStore } from "@/lib/store/store";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    image: "/images/onboarding-1.jpg",
    tag: "Bienvenue",
    title: "Bienvenue dans la mode bébé premium",
    subtitle:
      "Découvrez une collection exclusive de vêtements doux et stylés pour vos tout-petits. Qualité premium, prix adaptés.",
    cta: "Suivant",
  },
  {
    image: "/images/onboarding-2.jpg",
    tag: "Nos Packs",
    title: "Créez vos packs personnalisés",
    subtitle:
      "Choisissez entre le Pack Basique, Debout ou Caviar et composez votre sélection idéale selon votre budget.",
    cta: "Suivant",
  },
  {
    image: "/images/onboarding-3.jpg",
    tag: "Simple & Rapide",
    title: "Achetez facilement et rapidement",
    subtitle:
      "Commandez en quelques clics, suivez votre commande et recevez vos achats directement en Côte d'Ivoire.",
    cta: "Commencer",
  },
];

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const router = useRouter();
  const { setHasSeenOnboarding } = useUIStore();

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  const handleNext = () => {
    if (isLast) {
      setHasSeenOnboarding(true);
      router.push("/");
    } else {
      setDirection(1);
      setStep((s) => s + 1);
    }
  };

  const handleSkip = () => {
    setHasSeenOnboarding(true);
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <div className="w-full max-w-md mx-auto">
        {/* Logo */}
        <div className="flex items-center justify-center gap-2 mb-8">
          <Baby className="w-8 h-8 text-primary" />
          <span className="font-serif font-bold text-2xl text-primary">
            Unikids Store CI
          </span>
        </div>

        {/* Card */}
        <div className="relative overflow-hidden">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={step}
              custom={direction}
              initial={{ x: direction > 0 ? 60 : -60, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction > 0 ? -60 : 60, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              className="bg-card rounded-3xl overflow-hidden shadow-lg border border-border"
            >
              {/* Image */}
              <div className="relative h-64 sm:h-72">
                <Image
                  src={current.image}
                  alt={current.title}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                <span className="absolute top-4 left-4 bg-primary text-primary-foreground text-xs font-bold px-3 py-1 rounded-full">
                  {current.tag}
                </span>
              </div>

              {/* Text */}
              <div className="p-6">
                <h2 className="font-serif font-bold text-xl text-balance text-foreground mb-3 leading-snug">
                  {current.title}
                </h2>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {current.subtitle}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {STEPS.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setDirection(i > step ? 1 : -1);
                setStep(i);
              }}
              aria-label={`Étape ${i + 1}`}
              className={cn(
                "transition-all duration-300 rounded-full",
                i === step
                  ? "w-8 h-2 bg-primary"
                  : "w-2 h-2 bg-border hover:bg-muted-foreground",
              )}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between mt-6 gap-4">
          <button
            onClick={handleSkip}
            className="text-sm text-muted-foreground hover:text-foreground transition-colors font-semibold py-2"
          >
            Passer
          </button>
          <button
            onClick={handleNext}
            className="flex items-center gap-2 bg-primary text-primary-foreground font-bold px-6 py-3 rounded-2xl hover:bg-primary/90 transition-colors text-sm"
          >
            {current.cta}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
