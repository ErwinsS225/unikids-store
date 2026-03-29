"use client";

import React, { useMemo } from "react";
import { motion } from "framer-motion";
import {
  DollarSign,
  ShoppingCart,
  Baby,
  Package,
  TrendingUp,
  AlertTriangle,
  Clock,
  CheckCircle2,
} from "lucide-react";
import { useStore } from "@/lib/store/store";
import { AdminLayout } from "@/components/dashboard/admin-layout";
import { StatCard } from "@/components/dashboard/stat-card";
import { SalesChart } from "@/components/charts/sales-chart";
import { PackStatsChart } from "@/components/charts/pack-stats-chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
  const { products, orders, packs } = useStore();

  // Calculate statistics
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const productsSold = orders.reduce(
      (sum, order) => sum + order.products.reduce((s, p) => s + p.quantity, 0),
      0,
    );

    const packsSold = packs.map((pack) => ({
      name: pack.name,
      id: pack.id,
      color: pack.color,
      sold: orders.filter((o) => o.packType === pack.id).length,
      revenue: orders
        .filter((o) => o.packType === pack.id)
        .reduce((sum, o) => sum + o.total, 0),
    }));

    const lowStockProducts = products.filter((p) => p.stock < 10);

    const topProducts = [...products]
      .sort((a, b) => {
        const aSold = orders.reduce(
          (sum, o) =>
            sum +
            o.products
              .filter((p) => p.productId === a.id)
              .reduce((s, p) => s + p.quantity, 0),
          0,
        );
        const bSold = orders.reduce(
          (sum, o) =>
            sum +
            o.products
              .filter((p) => p.productId === b.id)
              .reduce((s, p) => s + p.quantity, 0),
          0,
        );
        return bSold - aSold;
      })
      .slice(0, 5);

    const recentOrders = [...orders]
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
      )
      .slice(0, 5);

    // Generate chart data (simulated weekly data)
    const chartData = [
      { date: "Lun", sales: 45000, orders: 3 },
      { date: "Mar", sales: 52000, orders: 4 },
      { date: "Mer", sales: 38000, orders: 2 },
      { date: "Jeu", sales: 65000, orders: 5 },
      { date: "Ven", sales: 78000, orders: 6 },
      { date: "Sam", sales: 92000, orders: 7 },
      { date: "Dim", sales: 55000, orders: 4 },
    ];

    return {
      totalRevenue,
      totalOrders,
      productsSold,
      packsSold,
      lowStockProducts,
      topProducts,
      recentOrders,
      chartData,
    };
  }, [products, orders, packs]);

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

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      day: "2-digit",
      month: "short",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              Tableau de bord
            </h1>
            <p className="text-gray-500 mt-1">
              Vue d'ensemble de votre activité e-commerce
            </p>
          </div>
          <div className="flex items-center gap-2 text-sm text-gray-500">
            <Clock className="w-4 h-4" />
            Dernière mise à jour: {new Date().toLocaleTimeString("fr-FR")}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Chiffre d'affaires"
            value={`${stats.totalRevenue.toLocaleString()} FCFA`}
            icon={<DollarSign className="w-6 h-6" />}
            trend={12.5}
            trendLabel="vs semaine dernière"
            color="green"
          />
          <StatCard
            title="Total commandes"
            value={stats.totalOrders}
            icon={<ShoppingCart className="w-6 h-6" />}
            trend={8.2}
            trendLabel="vs semaine dernière"
            color="pink"
          />
          <StatCard
            title="Produits vendus"
            value={stats.productsSold}
            icon={<Baby className="w-6 h-6" />}
            trend={15.3}
            trendLabel="vs semaine dernière"
            color="purple"
          />
          <StatCard
            title="Packs vendus"
            value={stats.packsSold.reduce((sum, p) => sum + p.sold, 0)}
            icon={<Package className="w-6 h-6" />}
            trend={5.7}
            trendLabel="vs semaine dernière"
            color="orange"
          />
        </div>

        {/* Charts Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <SalesChart data={stats.chartData} />
          </div>
          <PackStatsChart
            stats={stats.packsSold.map((p) => ({
              name: p.name.replace("Pack ", ""),
              value: p.sold,
              color: p.color,
              sold: p.sold,
              revenue: p.revenue,
            }))}
          />
        </div>

        {/* Bottom Row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Top Products */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-pink-500" />
                Meilleures ventes
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[280px]">
                <div className="space-y-3">
                  {stats.topProducts.map((product, index) => (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center text-sm font-bold text-pink-600">
                        {index + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 truncate">
                          {product.name}
                        </p>
                        <p className="text-xs text-gray-500">
                          {product.category}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold text-gray-900">
                          {product.price.toLocaleString()} FCFA
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Low Stock Alerts */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-orange-500" />
                Alertes stock faible
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[280px]">
                <div className="space-y-3">
                  {stats.lowStockProducts.length === 0 ? (
                    <div className="text-center py-8 text-gray-500">
                      <CheckCircle2 className="w-12 h-12 mx-auto text-green-500 mb-2" />
                      <p>Tous les stocks sont bons</p>
                    </div>
                  ) : (
                    stats.lowStockProducts.map((product) => (
                      <div
                        key={product.id}
                        className="flex items-center gap-3 p-2 rounded-lg bg-orange-50 border border-orange-100"
                      >
                        <div className="w-10 h-10 rounded-lg bg-orange-100 flex items-center justify-center flex-shrink-0">
                          <Package className="w-5 h-5 text-orange-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {product.name}
                          </p>
                          <p className="text-xs text-orange-600">
                            Stock: {product.stock} unités
                          </p>
                        </div>
                        <Badge
                          variant="secondary"
                          className={cn(
                            "text-xs",
                            product.stock < 5
                              ? "bg-red-100 text-red-700"
                              : "bg-orange-100 text-orange-700",
                          )}
                        >
                          {product.stock < 5 ? "Critique" : "Faible"}
                        </Badge>
                      </div>
                    ))
                  )}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Recent Orders */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg font-semibold flex items-center gap-2">
                <Clock className="w-5 h-5 text-blue-500" />
                Activité récente
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[280px]">
                <div className="space-y-3">
                  {stats.recentOrders.map((order) => {
                    const statusBadge = getStatusBadge(order.status);
                    return (
                      <div
                        key={order.id}
                        className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="w-10 h-10 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                          <ShoppingCart className="w-5 h-5 text-blue-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-900">
                              {order.id}
                            </p>
                            <Badge
                              variant="secondary"
                              className={cn("text-xs", statusBadge.color)}
                            >
                              {statusBadge.label}
                            </Badge>
                          </div>
                          <p className="text-xs text-gray-500 mt-0.5">
                            {order.customerName}
                          </p>
                          <p className="text-xs text-gray-400 mt-1">
                            {formatDate(order.createdAt)}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
