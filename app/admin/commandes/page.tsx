'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingCart,
  Download,
  Filter,
  Package,
  User,
  MapPin,
  Phone,
  Mail,
  X,
} from 'lucide-react';
import { useStore, Order } from '@/lib/store/store';
import { AdminLayout } from '@/components/dashboard/admin-layout';
import { OrdersTable } from '@/components/tables/orders-table';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function OrdersPage() {
  const { orders, updateOrderStatus } = useStore();
  
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const stats = useMemo(() => {
    return {
      total: orders.length,
      enAttente: orders.filter((o) => o.status === 'attente').length,
      confirmee: orders.filter((o) => o.status === 'confirme').length,
      livree: orders.filter((o) => o.status === 'livree').length,
      revenue: orders.reduce((sum, o) => sum + o.total, 0),
    };
  }, [orders]);

  const handleViewOrder = (order: Order) => {
    setSelectedOrder(order);
    setIsViewModalOpen(true);
  };

  const handleStatusChange = (orderId: string, status: Order['status']) => {
    updateOrderStatus(orderId, status);
    toast.success(`Commande ${orderId} marquée comme ${status === 'confirme' ? 'confirmée' : 'livrée'}`);
  };

  const handleExport = () => {
    toast.info('Exportation des commandes en cours... (simulation)');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getStatusBadge = (status: Order['status']) => {
    switch (status) {
      case 'attente':
        return { label: 'En attente', color: 'bg-amber-100 text-amber-700' };
      case 'confirme':
        return { label: 'Confirmée', color: 'bg-blue-100 text-blue-700' };
      case 'livree':
        return { label: 'Livrée', color: 'bg-green-100 text-green-700' };
      default:
        return { label: status, color: 'bg-gray-100 text-gray-700' };
    }
  };

  const getPackBadgeColor = (packType: string) => {
    switch (packType) {
      case 'basique':
        return 'bg-blue-100 text-blue-700';
      case 'debout':
        return 'bg-purple-100 text-purple-700';
      case 'caviar':
        return 'bg-amber-100 text-amber-700';
      default:
        return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Commandes</h1>
            <p className="text-gray-500 mt-1">
              Gérez et suivez toutes les commandes
            </p>
          </div>
          <Button onClick={handleExport} variant="outline">
            <Download className="w-4 h-4 mr-2" />
            Exporter
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="text-2xl font-bold text-gray-900">{stats.total}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Filter className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">En attente</p>
                <p className="text-2xl font-bold text-gray-900">{stats.enAttente}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Confirmées</p>
                <p className="text-2xl font-bold text-gray-900">{stats.confirmee}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Livrées</p>
                <p className="text-2xl font-bold text-gray-900">{stats.livree}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl p-4 shadow-sm text-white"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                <ShoppingCart className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-white/80">Revenu total</p>
                <p className="text-2xl font-bold">{stats.revenue.toLocaleString()} FCFA</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Orders Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <OrdersTable
            orders={orders}
            onView={handleViewOrder}
            onStatusChange={handleStatusChange}
          />
        </motion.div>
      </div>

      {/* View Order Details Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>Détails de la commande</DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsViewModalOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>

          {selectedOrder && (
            <div className="space-y-6">
              {/* Order Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b">
                <div>
                  <p className="text-2xl font-bold text-gray-900">
                    {selectedOrder.id}
                  </p>
                  <p className="text-sm text-gray-500">
                    {formatDate(selectedOrder.createdAt)}
                  </p>
                </div>
                <Badge
                  variant="secondary"
                  className={cn(
                    'text-sm px-3 py-1',
                    getStatusBadge(selectedOrder.status).color
                  )}
                >
                  {getStatusBadge(selectedOrder.status).label}
                </Badge>
              </div>

              {/* Customer Info */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <User className="w-4 h-4 text-gray-500" />
                    <p className="text-sm font-medium text-gray-700">Client</p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {selectedOrder.customerName}
                  </p>
                  <div className="flex items-center gap-2 mt-2 text-sm text-gray-600">
                    <Mail className="w-4 h-4" />
                    {selectedOrder.customerEmail}
                  </div>
                  <div className="flex items-center gap-2 mt-1 text-sm text-gray-600">
                    <Phone className="w-4 h-4" />
                    {selectedOrder.phone}
                  </div>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 mb-3">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <p className="text-sm font-medium text-gray-700">
                      Adresse de livraison
                    </p>
                  </div>
                  <p className="font-semibold text-gray-900">
                    {selectedOrder.address}
                  </p>
                </div>
              </div>

              {/* Pack Info */}
              <div className="rounded-xl bg-gradient-to-r from-pink-50 to-purple-50 p-4 border border-pink-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-700">Pack sélectionné</p>
                    <p className="text-lg font-bold text-gray-900 mt-1">
                      Pack {selectedOrder.packType.charAt(0).toUpperCase() + selectedOrder.packType.slice(1)}
                    </p>
                  </div>
                  <Badge
                    variant="secondary"
                    className={cn('text-sm', getPackBadgeColor(selectedOrder.packType))}
                  >
                    {selectedOrder.packPrice.toLocaleString()} FCFA
                  </Badge>
                </div>
              </div>

              {/* Products List */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Produits commandés</p>
                <div className="rounded-xl border overflow-hidden">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">
                          Produit
                        </th>
                        <th className="text-center py-3 px-4 text-sm font-medium text-gray-600">
                          Quantité
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">
                          Prix
                        </th>
                        <th className="text-right py-3 px-4 text-sm font-medium text-gray-600">
                          Total
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {selectedOrder.products.map((product, index) => (
                        <tr
                          key={`${product.productId}-${index}`}
                          className="border-t"
                        >
                          <td className="py-3 px-4 text-sm text-gray-900">
                            {product.name}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600 text-center">
                            {product.quantity}
                          </td>
                          <td className="py-3 px-4 text-sm text-gray-600 text-right">
                            {product.price.toLocaleString()} FCFA
                          </td>
                          <td className="py-3 px-4 text-sm font-semibold text-gray-900 text-right">
                            {(product.price * product.quantity).toLocaleString()} FCFA
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Order Summary */}
              <div className="rounded-xl bg-gray-50 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Sous-total</span>
                  <span className="font-medium text-gray-900">
                    {selectedOrder.products
                      .reduce((sum, p) => sum + p.price * p.quantity, 0)
                      .toLocaleString()}{' '}
                    FCFA
                  </span>
                </div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Pack</span>
                  <span className="font-medium text-gray-900">
                    {selectedOrder.packPrice.toLocaleString()} FCFA
                  </span>
                </div>
                <div className="border-t pt-2 mt-2 flex items-center justify-between">
                  <span className="text-base font-semibold text-gray-900">Total</span>
                  <span className="text-xl font-bold text-pink-600">
                    {selectedOrder.total.toLocaleString()} FCFA
                  </span>
                </div>
              </div>

              {/* Actions */}
              {selectedOrder.status !== 'livree' && (
                <div className="flex justify-end gap-3 pt-4 border-t">
                  {selectedOrder.status === 'attente' && (
                    <Button
                      onClick={() => {
                        handleStatusChange(selectedOrder.id, 'confirme');
                        setIsViewModalOpen(false);
                      }}
                      className="bg-blue-500 hover:bg-blue-600"
                    >
                      Confirmer la commande
                    </Button>
                  )}
                  {selectedOrder.status === 'confirme' && (
                    <Button
                      onClick={() => {
                        handleStatusChange(selectedOrder.id, 'livree');
                        setIsViewModalOpen(false);
                      }}
                      className="bg-green-500 hover:bg-green-600"
                    >
                      Marquer comme livrée
                    </Button>
                  )}
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
