"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  ShoppingCart,
  Heart,
  Search,
  Menu,
  X,
  User,
  Baby,
  Moon,
  Sun,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  useCartStore,
  useAuthStore,
  useWishlistStore,
} from "@/lib/store/store";
import { useTheme } from "@/hooks/use-theme";
import { cn } from "@/lib/utils";
import { CartButton } from "@/components/cart/cart-button";

const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/produits", label: "Produits" },
  { href: "/packs", label: "Packs" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const pathname = usePathname();
  const { items } = useCartStore();
  const { user, isAuthenticated } = useAuthStore();
  const { items: wishlist } = useWishlistStore();
  const { theme, toggleTheme } = useTheme();

  const cartCount = items.reduce((s, i) => s + i.quantity, 0);
  const wishlistCount = wishlist.length;

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-sm">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            href="/"
            className="flex items-center gap-2 font-serif font-bold text-xl text-primary"
          >
            <Baby className="w-7 h-7 text-primary" />
            <span className="text-balance">
              Unikids Store{" "}
              <span className="text-foreground/60 text-sm font-sans font-semibold">
                CI
              </span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-6">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-primary",
                  pathname === link.href
                    ? "text-primary border-b-2 border-primary pb-0.5"
                    : "text-foreground/70",
                )}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="p-2 rounded-xl hover:bg-secondary transition-colors"
              aria-label="Rechercher"
            >
              <Search className="w-5 h-5 text-foreground/70" />
            </button>

            {/* Dark mode */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-xl hover:bg-secondary transition-colors"
              aria-label="Changer le thème"
            >
              {theme === "dark" ? (
                <Sun className="w-5 h-5 text-foreground/70" />
              ) : (
                <Moon className="w-5 h-5 text-foreground/70" />
              )}
            </button>

            {/* Wishlist */}
            <Link
              href="/wishlist"
              className="relative p-2 rounded-xl hover:bg-secondary transition-colors"
              aria-label="Liste de souhaits"
            >
              <Heart className="w-5 h-5 text-foreground/70" />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 bg-primary text-primary-foreground text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart Button */}
            <CartButton />

            {/* Auth */}
            <Link
              href={isAuthenticated ? "/profile" : "/auth"}
              className="hidden md:flex items-center gap-1.5 p-2 rounded-xl hover:bg-secondary transition-colors"
            >
              <User className="w-5 h-5 text-foreground/70" />
              <span className="text-sm font-semibold text-foreground/70">
                {isAuthenticated ? user?.name?.split(" ")[0] : "Connexion"}
              </span>
            </Link>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-xl hover:bg-secondary transition-colors"
              aria-label="Menu"
            >
              {mobileOpen ? (
                <X className="w-5 h-5" />
              ) : (
                <Menu className="w-5 h-5" />
              )}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="pb-3">
                <input
                  autoFocus
                  type="text"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && searchValue.trim()) {
                      window.location.href = `/produits?q=${encodeURIComponent(searchValue.trim())}`;
                    }
                  }}
                  placeholder="Rechercher des vêtements bébé..."
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-secondary/50 focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden border-t border-border bg-background"
          >
            <div className="flex flex-col p-4 gap-2">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "py-2.5 px-3 rounded-xl text-sm font-semibold transition-colors",
                    pathname === link.href
                      ? "bg-primary/10 text-primary"
                      : "text-foreground/70 hover:bg-secondary",
                  )}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href={isAuthenticated ? "/profile" : "/auth"}
                onClick={() => setMobileOpen(false)}
                className="py-2.5 px-3 rounded-xl text-sm font-semibold text-foreground/70 hover:bg-secondary"
              >
                {isAuthenticated
                  ? `Mon compte (${user?.name?.split(" ")[0]})`
                  : "Connexion / Inscription"}
              </Link>
              {user?.role === "admin" && (
                <Link
                  href="/admin"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-3 rounded-xl text-sm font-semibold bg-primary/10 text-primary"
                >
                  Admin Dashboard
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
