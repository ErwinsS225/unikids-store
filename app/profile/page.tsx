"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingBag,
  Package,
  LogOut,
  Edit2,
  ArrowLeft,
  Heart,
  DollarSign,
} from "lucide-react";
import { useAuthStore, useStore } from "@/lib/store/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { toast } from "sonner";

export default function ProfilePage() {
  const router = useRouter();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { orders } = useStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted && !isAuthenticated) {
      router.push("/auth");
    }
  }, [isAuthenticated, router, mounted]);

  const handleLogout = () => {
    logout();
    toast.success("Déconnecté avec succès");
    router.push("/");
  };

  if (!mounted || !isAuthenticated || !user) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center">
          <div className="text-center">
            <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4" />
            <p className="text-muted-foreground">Chargement...</p>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  // Get user orders
  const userOrders = orders.filter((order) => order.customerEmail === user.email);
  const totalSpent = userOrders.reduce((sum, order) => sum + order.total, 0);

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "attente":
        return { label: "En attente", color: "bg-amber-100 text-amber-700" };
      case "confirme":
        return { label: "Confirmée", color: "bg-blue-100 text-blue-700" };
      case "livree":
        return { label: "Livrée", color: "bg-green-100 text-green-700" };
      default:
        return { label: status, color: "bg-gray-100 text-gray-700" };
    }
  };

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
            <h1 className="font-serif text-3xl font-bold">Mon Profil</h1>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Profile Info */}
            <div className="lg:col-span-1">
              <div className="bg-card border rounded-2xl p-6 sticky top-24">
                {/* Avatar */}
                <div className="text-center mb-6">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 mx-auto flex items-center justify-center text-white text-3xl font-bold mb-3">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <h2 className="font-bold text-xl">{user.name}</h2>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>

                {/* Info List */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-3 text-sm">
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground truncate">
                      {user.email}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="w-4 h-4 text-muted-foreground" />
                    <span>{user.phone}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    <span>{user.address}</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span>Membre depuis {formatDate(user.registeredAt)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="space-y-2">
                  <Button variant="outline" className="w-full" size="sm">
                    <Edit2 className="w-4 h-4 mr-2" />
                    Modifier le profil
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full text-destructive hover:text-destructive"
                    size="sm"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Déconnexion
                  </Button>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Stats */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="bg-card border rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                      <ShoppingBag className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Commandes
                      </p>
                      <p className="text-2xl font-bold">{userOrders.length}</p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                      <DollarSign className="w-5 h-5 text-green-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Total dépensé
                      </p>
                      <p className="text-2xl font-bold">
                        {totalSpent.toLocaleString()} FCFA
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-card border rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center">
                      <Heart className="w-5 h-5 text-pink-600" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">
                        Favoris
                      </p>
                      <p className="text-2xl font-bold">0</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Orders History */}
              <div className="bg-card border rounded-2xl p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-lg flex items-center gap-2">
                    <Package className="w-5 h-5" />
                    Historique des commandes
                  </h2>
                  <Link href="/commandes">
                    <Button variant="ghost" size="sm">
                      Voir tout
                    </Button>
                  </Link>
                </div>

                {userOrders.length === 0 ? (
                  <div className="text-center py-8 text-muted-foreground">
                    <Package className="w-12 h-12 mx-auto mb-3 opacity-20" />
                    <p>Aucune commande</p>
                    <p className="text-sm mt-1">
                      Découvrez nos packs et produits
                    </p>
                    <Link href="/packs" className="mt-3 inline-block">
                      <Button size="sm">Voir les packs</Button>
                    </Link>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {userOrders.slice(0, 5).map((order) => {
                      const statusBadge = getStatusBadge(order.status);
                      return (
                        <div
                          key={order.id}
                          className="border rounded-xl p-4 hover:bg-secondary/50 transition-colors"
                        >
                          <div className="flex items-center justify-between mb-3">
                            <div>
                              <p className="font-semibold">{order.id}</p>
                              <p className="text-sm text-muted-foreground">
                                {formatDate(order.createdAt)}
                              </p>
                            </div>
                            <Badge
                              variant="secondary"
                              className={statusBadge.color}
                            >
                              {statusBadge.label}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="text-sm text-muted-foreground">
                              {order.products.length} article(s) • Pack{" "}
                              {order.packType}
                            </div>
                            <p className="font-bold text-primary">
                              {order.total.toLocaleString()} FCFA
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
