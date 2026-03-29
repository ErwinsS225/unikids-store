'use client';

import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import {
  TrendingUp,
  TrendingDown,
  ShoppingCart,
  DollarSign,
  Users,
  Package,
  Calendar,
  Download,
} from 'lucide-react';
import { useStore } from '@/lib/store/store';
import { AdminLayout } from '@/components/dashboard/admin-layout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

export default function StatisticsPage() {
  const { products, orders, users, packs } = useStore();
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('month');

  // Calculate comprehensive statistics
  const stats = useMemo(() => {
    const totalRevenue = orders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = orders.length;
    const totalProductsSold = orders.reduce(
      (sum, order) => sum + order.products.reduce((s, p) => s + p.quantity, 0),
      0
    );
    const totalCustomers = users.length;
    const activeCustomers = users.filter((u) => u.totalOrders > 0).length;

    // Average order value
    const avgOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

    // Conversion rate (simulated - orders / total visitors)
    const conversionRate = 3.2;

    // Revenue by pack type
    const revenueByPack = packs.map((pack) => ({
      name: pack.name.replace('Pack ', ''),
      revenue: orders
        .filter((o) => o.packType === pack.id)
        .reduce((sum, o) => sum + o.total, 0),
      sold: orders.filter((o) => o.packType === pack.id).length,
      color: pack.color,
    }));

    // Top products by sales
    const topProducts = products
      .map((product) => ({
        ...product,
        sold: orders.reduce(
          (sum, order) =>
            sum +
            order.products
              .filter((p) => p.productId === product.id)
              .reduce((s, p) => s + p.quantity, 0),
          0
        ),
        revenue: orders.reduce(
          (sum, order) =>
            sum +
            order.products
              .filter((p) => p.productId === product.id)
              .reduce((s, p) => s + p.price * p.quantity, 0),
          0
        ),
      }))
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 10);

    // Daily revenue (simulated for the last 7 days)
    const dailyRevenue = [
      { day: 'Lun', revenue: 45000, orders: 3 },
      { day: 'Mar', revenue: 52000, orders: 4 },
      { day: 'Mer', revenue: 38000, orders: 2 },
      { day: 'Jeu', revenue: 65000, orders: 5 },
      { day: 'Ven', revenue: 78000, orders: 6 },
      { day: 'Sam', revenue: 92000, orders: 7 },
      { day: 'Dim', revenue: 55000, orders: 4 },
    ];

    // Monthly revenue (simulated)
    const monthlyRevenue = [
      { month: 'Jan', revenue: 450000, orders: 32 },
      { month: 'Fév', revenue: 520000, orders: 38 },
      { month: 'Mar', revenue: 680000, orders: 45 },
      { month: 'Avr', revenue: 590000, orders: 41 },
      { month: 'Mai', revenue: 720000, orders: 52 },
      { month: 'Juin', revenue: 850000, orders: 58 },
    ];

    // Category distribution
    const categoryStats = Array.from(
      new Set(products.map((p) => p.category))
    ).map((category) => {
      const categoryProducts = products.filter((p) => p.category === category);
      const categoryRevenue = categoryProducts.reduce(
        (sum, product) =>
          sum +
          orders.reduce(
            (orderSum, order) =>
              orderSum +
              order.products
                .filter((p) => p.productId === product.id)
                .reduce((s, p) => s + p.price * p.quantity, 0),
            0
          ),
        0
      );
      return {
        name: category,
        value: categoryRevenue,
        products: categoryProducts.length,
      };
    });

    // Customer spending distribution
    const customerSpending = [
      { range: '< 50k FCFA', count: users.filter((u) => u.totalSpent < 50000).length },
      { range: '50k - 100k FCFA', count: users.filter((u) => u.totalSpent >= 50000 && u.totalSpent < 100000).length },
      { range: '100k - 200k FCFA', count: users.filter((u) => u.totalSpent >= 100000 && u.totalSpent < 200000).length },
      { range: '> 200k FCFA', count: users.filter((u) => u.totalSpent >= 200000).length },
    ];

    return {
      totalRevenue,
      totalOrders,
      totalProductsSold,
      totalCustomers,
      activeCustomers,
      avgOrderValue,
      conversionRate,
      revenueByPack,
      topProducts,
      dailyRevenue,
      monthlyRevenue,
      categoryStats,
      customerSpending,
    };
  }, [products, orders, users, packs]);

  const handleExport = () => {
    toast.success('Rapport statistique exporté avec succès (simulation)');
  };

  const formatCurrency = (value: number) => {
    return `${value.toLocaleString()} FCFA`;
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Statistiques</h1>
            <p className="text-gray-500 mt-1">
              Analysez les performances de votre boutique
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Select value={timeRange} onValueChange={(v) => setTimeRange(v as any)}>
              <SelectTrigger className="w-[150px]">
                <Calendar className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="week">Cette semaine</SelectItem>
                <SelectItem value="month">Ce mois</SelectItem>
                <SelectItem value="year">Cette année</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={handleExport} variant="outline">
              <Download className="w-4 h-4 mr-2" />
              Exporter
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <Badge className="bg-green-100 text-green-700">
                <TrendingUp className="w-3 h-3 mr-1" />
                +12.5%
              </Badge>
            </div>
            <p className="text-sm text-gray-500">Revenu total</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {formatCurrency(stats.totalRevenue)}
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center">
                <ShoppingCart className="w-6 h-6 text-pink-600" />
              </div>
              <Badge className="bg-pink-100 text-pink-700">
                <TrendingUp className="w-3 h-3 mr-1" />
                +8.2%
              </Badge>
            </div>
            <p className="text-sm text-gray-500">Commandes totales</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalOrders}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                <Package className="w-6 h-6 text-purple-600" />
              </div>
              <Badge className="bg-purple-100 text-purple-700">
                <TrendingUp className="w-3 h-3 mr-1" />
                +15.3%
              </Badge>
            </div>
            <p className="text-sm text-gray-500">Produits vendus</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.totalProductsSold}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <Badge className="bg-blue-100 text-blue-700">
                <TrendingUp className="w-3 h-3 mr-1" />
                +5.7%
              </Badge>
            </div>
            <p className="text-sm text-gray-500">Clients actifs</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">
              {stats.activeCustomers}/{stats.totalCustomers}
            </p>
          </motion.div>
        </div>

        {/* Charts Tabs */}
        <Tabs defaultValue="revenue" className="space-y-4">
          <TabsList className="grid w-full max-w-md grid-cols-4">
            <TabsTrigger value="revenue">Revenus</TabsTrigger>
            <TabsTrigger value="packs">Packs</TabsTrigger>
            <TabsTrigger value="products">Produits</TabsTrigger>
            <TabsTrigger value="customers">Clients</TabsTrigger>
          </TabsList>

          {/* Revenue Tab */}
          <TabsContent value="revenue">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Évolution quotidienne des revenus</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.dailyRevenue}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                        <Tooltip
                          content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="rounded-lg border bg-white p-4 shadow-sm">
                                  <p className="text-sm font-medium text-gray-900">{label}</p>
                                  <p className="text-sm text-pink-600 mt-1">
                                    Revenu: {payload[0]?.value?.toLocaleString()} FCFA
                                  </p>
                                  <p className="text-sm text-purple-600">
                                    Commandes: {payload[1]?.value}
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Legend />
                        <Bar dataKey="revenue" fill="#EC4899" radius={[8, 8, 0, 0]} name="Revenu" />
                        <Bar dataKey="orders" fill="#8B5CF6" radius={[8, 8, 0, 0]} name="Commandes" />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Évolution mensuelle des revenus</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={stats.monthlyRevenue}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                        <Tooltip
                          content={({ active, payload, label }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="rounded-lg border bg-white p-4 shadow-sm">
                                  <p className="text-sm font-medium text-gray-900">{label}</p>
                                  <p className="text-sm text-pink-600 mt-1">
                                    Revenu: {payload[0]?.value?.toLocaleString()} FCFA
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Legend />
                        <Line type="monotone" dataKey="revenue" stroke="#EC4899" strokeWidth={3} dot={{ fill: '#EC4899', r: 6 }} name="Revenu" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Packs Tab */}
          <TabsContent value="packs">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Répartition des revenus par pack</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={stats.revenueByPack}
                          cx="50%"
                          cy="50%"
                          innerRadius={80}
                          outerRadius={120}
                          paddingAngle={5}
                          dataKey="revenue"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          labelLine={false}
                        >
                          {stats.revenueByPack.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="rounded-lg border bg-white p-4 shadow-sm">
                                  <p className="text-sm font-medium text-gray-900">{data.name}</p>
                                  <p className="text-sm text-gray-500 mt-1">Vendus: {data.sold}</p>
                                  <p className="text-sm font-semibold text-pink-600">
                                    {data.revenue.toLocaleString()} FCFA
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Performance des packs</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {stats.revenueByPack.map((pack) => (
                      <div key={pack.name} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div
                              className="w-4 h-4 rounded"
                              style={{ backgroundColor: pack.color }}
                            />
                            <span className="font-medium">{pack.name}</span>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold">{pack.revenue.toLocaleString()} FCFA</p>
                            <p className="text-sm text-gray-500">{pack.sold} ventes</p>
                          </div>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${(pack.revenue / stats.totalRevenue) * 100}%`,
                              backgroundColor: pack.color,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Products Tab */}
          <TabsContent value="products">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Top 10 produits par revenu</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[400px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.topProducts} layout="vertical">
                        <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#E5E7EB" />
                        <XAxis type="number" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} tickFormatter={(v) => `${v / 1000}k`} />
                        <YAxis type="category" dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6B7280', fontSize: 11 }} width={150} />
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              const data = payload[0].payload;
                              return (
                                <div className="rounded-lg border bg-white p-4 shadow-sm">
                                  <p className="text-sm font-medium text-gray-900">{data.name}</p>
                                  <p className="text-sm text-pink-600 mt-1">
                                    Revenu: {data.revenue.toLocaleString()} FCFA
                                  </p>
                                  <p className="text-sm text-purple-600">
                                    Vendus: {data.sold}
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="revenue" fill="#EC4899" radius={[0, 8, 8, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Répartition par catégorie</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={stats.categoryStats}
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          dataKey="value"
                          label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                          labelLine={false}
                        >
                          {stats.categoryStats.map((entry, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={['#EC4899', '#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EF4444'][index % 6]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                        <Legend />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Customers Tab */}
          <TabsContent value="customers">
            <div className="grid gap-6 lg:grid-cols-2">
              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Répartition des dépenses clients</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={stats.customerSpending}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                        <XAxis dataKey="range" axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 10 }} dy={10} />
                        <YAxis axisLine={false} tickLine={false} tick={{ fill: '#9CA3AF', fontSize: 12 }} />
                        <Tooltip
                          content={({ active, payload }) => {
                            if (active && payload && payload.length) {
                              return (
                                <div className="rounded-lg border bg-white p-4 shadow-sm">
                                  <p className="text-sm font-medium text-gray-900">{payload[0]?.payload?.range}</p>
                                  <p className="text-sm text-pink-600 mt-1">
                                    Clients: {payload[0]?.value}
                                  </p>
                                </div>
                              );
                            }
                            return null;
                          }}
                        />
                        <Bar dataKey="count" fill="#3B82F6" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-0 shadow-sm">
                <CardHeader>
                  <CardTitle>Métriques clients</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4 border border-blue-100">
                      <p className="text-sm text-gray-500">Total clients</p>
                      <p className="text-3xl font-bold text-gray-900 mt-1">{stats.totalCustomers}</p>
                    </div>
                    <div className="rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-4 border border-green-100">
                      <p className="text-sm text-gray-500">Clients actifs</p>
                      <p className="text-3xl font-bold text-gray-900 mt-1">{stats.activeCustomers}</p>
                    </div>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Panier moyen</span>
                      <span className="text-xl font-bold text-gray-900">
                        {Math.round(stats.avgOrderValue).toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Taux de conversion</span>
                      <span className="text-xl font-bold text-green-600">
                        {stats.conversionRate}%
                      </span>
                    </div>
                    <p className="text-xs text-gray-500">
                      Pourcentage de visiteurs qui achètent
                    </p>
                  </div>

                  <div className="rounded-xl bg-gray-50 p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">Revenu par client</span>
                      <span className="text-xl font-bold text-gray-900">
                        {Math.round(stats.totalRevenue / stats.activeCustomers).toLocaleString()} FCFA
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
}
