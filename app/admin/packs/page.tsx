"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import {
  Gift,
  Package,
  Edit2,
  Check,
  X,
  TrendingUp,
  ShoppingBag,
  Info,
} from "lucide-react";
import { useStore, Pack } from "@/lib/store/store";
import { AdminLayout } from "@/components/dashboard/admin-layout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export default function PacksPage() {
  const { packs, orders, products, updatePack } = useStore();

  const [editingPack, setEditingPack] = useState<Pack | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editedPrice, setEditedPrice] = useState<number>(0);

  const packStats = useMemo(() => {
    return packs.map((pack) => {
      const packOrders = orders.filter((o) => o.packType === pack.id);
      const sold = packOrders.length;
      const revenue = packOrders.reduce((sum, o) => sum + o.total, 0);
      const allowedProducts = products.filter((p) =>
        pack.allowedCategories.includes(p.category),
      );

      return {
        ...pack,
        sold,
        revenue,
        allowedProductsCount: allowedProducts.length,
        allowedProducts,
      };
    });
  }, [packs, orders, products]);

  const totalPacksSold = packStats.reduce((sum, p) => sum + p.sold, 0);
  const totalPacksRevenue = packStats.reduce((sum, p) => sum + p.revenue, 0);

  const handleEditClick = (pack: Pack) => {
    setEditingPack(pack);
    setEditedPrice(pack.price);
    setIsEditModalOpen(true);
  };

  const handleSavePrice = () => {
    if (editingPack && editedPrice > 0) {
      updatePack(editingPack.id, { price: editedPrice });
      toast.success(`Prix du ${editingPack.name} mis à jour`);
      setIsEditModalOpen(false);
      setEditingPack(null);
    }
  };

  const getMostPopularPack = () => {
    return packStats.reduce(
      (max, p) => (p.sold > max.sold ? p : max),
      packStats[0],
    );
  };

  const mostPopularPack = getMostPopularPack();

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Packs</h1>
            <p className="text-gray-500 mt-1">
              Gérez les packs et leurs tarifs
            </p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid gap-4 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl p-6 shadow-sm text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <Gift className="w-6 h-6" />
              <p className="text-white/80">Total packs vendus</p>
            </div>
            <p className="text-4xl font-bold">{totalPacksSold}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 shadow-sm text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <TrendingUp className="w-6 h-6" />
              <p className="text-white/80">Revenu total packs</p>
            </div>
            <p className="text-4xl font-bold">
              {totalPacksRevenue.toLocaleString()} FCFA
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl p-6 shadow-sm text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <Package className="w-6 h-6" />
              <p className="text-white/80">Pack le plus populaire</p>
            </div>
            <p className="text-2xl font-bold">{mostPopularPack.name}</p>
            <p className="text-white/80 text-sm mt-1">
              {mostPopularPack.sold} ventes
            </p>
          </motion.div>
        </div>

        {/* Packs Cards */}
        <div className="grid gap-6 lg:grid-cols-3">
          {packStats.map((pack, index) => (
            <motion.div
              key={pack.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="border-0 shadow-lg overflow-hidden">
                <div className="h-3" style={{ backgroundColor: pack.color }} />
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${pack.color}20` }}
                      >
                        <Gift
                          className="w-6 h-6"
                          style={{ color: pack.color }}
                        />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{pack.name}</CardTitle>
                        <CardDescription className="text-xs mt-1">
                          {pack.maxItems
                            ? `${pack.maxItems} articles max`
                            : "Articles illimités"}
                        </CardDescription>
                      </div>
                    </div>
                    {pack.id === mostPopularPack.id && (
                      <Badge className="bg-gradient-to-r from-amber-400 to-orange-400 text-white border-0">
                        <TrendingUp className="w-3 h-3 mr-1" />
                        Populaire
                      </Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">{pack.description}</p>

                  {/* Price */}
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50">
                    <div>
                      <p className="text-sm text-gray-500">Prix actuel</p>
                      <p
                        className="text-3xl font-bold"
                        style={{ color: pack.color }}
                      >
                        {pack.price.toLocaleString()} FCFA
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditClick(pack)}
                    >
                      <Edit2 className="w-4 h-4" />
                    </Button>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-lg bg-gray-50 p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">
                        {pack.sold}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Vendus</p>
                    </div>
                    <div className="rounded-lg bg-gray-50 p-3 text-center">
                      <p className="text-2xl font-bold text-gray-900">
                        {pack.revenue.toLocaleString()}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">FCFA</p>
                    </div>
                  </div>

                  {/* Allowed Categories */}
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <Info className="w-4 h-4 text-gray-400" />
                      <p className="text-sm font-medium text-gray-700">
                        Catégories autorisées ({pack.allowedProductsCount})
                      </p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {pack.allowedCategories.map((category) => (
                        <Badge
                          key={category}
                          variant="secondary"
                          className="text-xs"
                        >
                          {category}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  {/* Threshold for Caviar */}
                  {pack.minThreshold && (
                    <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
                      <p className="text-sm text-amber-800">
                        <span className="font-semibold">Seuil minimum:</span>{" "}
                        {pack.minThreshold.toLocaleString()} FCFA d'achat pour
                        accéder à ce pack
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Products by Pack */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-gray-900">Produits par Pack</h2>
          <div className="grid gap-6 lg:grid-cols-3">
            {packStats.map((pack) => (
              <Card key={pack.id} className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: pack.color }}
                    />
                    {pack.name}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {pack.allowedProducts.slice(0, 5).map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50"
                      >
                        <div className="flex items-center gap-2">
                          <ShoppingBag className="w-4 h-4 text-gray-400" />
                          <span className="text-sm text-gray-700">
                            {product.name}
                          </span>
                        </div>
                        <span className="text-sm font-medium text-gray-900">
                          {product.price.toLocaleString()} FCFA
                        </span>
                      </div>
                    ))}
                    {pack.allowedProducts.length > 5 && (
                      <p className="text-xs text-gray-500 text-center pt-2">
                        +{pack.allowedProducts.length - 5} autres produits
                      </p>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Edit Pack Price Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Modifier le prix du pack</DialogTitle>
            <DialogDescription>
              Définissez le nouveau prix pour {editingPack?.name}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="price">Nouveau prix (FCFA)</Label>
              <Input
                id="price"
                type="number"
                value={editedPrice}
                onChange={(e) => setEditedPrice(Number(e.target.value))}
                className="text-lg"
              />
            </div>

            {editingPack?.id === "caviar" && (
              <div className="rounded-lg bg-amber-50 border border-amber-200 p-3">
                <p className="text-sm text-amber-800">
                  <Info className="w-4 h-4 inline mr-1" />
                  Le Pack Caviar nécessite un seuil minimum d'achat de{" "}
                  {editingPack.minThreshold?.toLocaleString()} FCFA
                </p>
              </div>
            )}
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleSavePrice}
              className="bg-gradient-to-r from-pink-500 to-purple-500"
            >
              <Check className="w-4 h-4 mr-2" />
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
