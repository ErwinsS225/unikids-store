'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  UserCheck,
  UserX,
  Search,
  MoreHorizontal,
  Shield,
  ShieldOff,
  Eye,
  Mail,
  Phone,
  MapPin,
  Calendar,
  ShoppingCart,
  DollarSign,
  X,
} from 'lucide-react';
import { useStore, User, Order } from '@/lib/store/store';
import { AdminLayout } from '@/components/dashboard/admin-layout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function UsersPage() {
  const { users, orders, blockUser, unblockUser } = useStore();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        user.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'active' && user.isActive && !user.isBlocked) ||
        (statusFilter === 'blocked' && user.isBlocked);
      return matchesSearch && matchesStatus;
    });
  }, [users, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    return {
      total: users.length,
      active: users.filter((u) => u.isActive && !u.isBlocked).length,
      blocked: users.filter((u) => u.isBlocked).length,
      totalRevenue: users.reduce((sum, u) => sum + u.totalSpent, 0),
    };
  }, [users]);

  const handleViewUser = (user: User) => {
    setSelectedUser(user);
    setIsViewModalOpen(true);
  };

  const handleBlockUser = (userId: string) => {
    blockUser(userId);
    toast.success('Utilisateur bloqué avec succès');
  };

  const handleUnblockUser = (userId: string) => {
    unblockUser(userId);
    toast.success('Utilisateur débloqué avec succès');
  };

  const getUserOrders = (userId: string): Order[] => {
    return orders.filter((o) => o.userId === userId);
  };

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Utilisateurs</h1>
            <p className="text-gray-500 mt-1">
              Gérez vos clients et leurs comptes
            </p>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-gray-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total utilisateurs</p>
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
              <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                <UserCheck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Utilisateurs actifs</p>
                <p className="text-2xl font-bold text-gray-900">{stats.active}</p>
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
              <div className="w-10 h-10 rounded-lg bg-red-100 flex items-center justify-center">
                <UserX className="w-5 h-5 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Utilisateurs bloqués</p>
                <p className="text-2xl font-bold text-gray-900">{stats.blocked}</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl p-4 shadow-sm text-white"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-white/20 flex items-center justify-center">
                <DollarSign className="w-5 h-5" />
              </div>
              <div>
                <p className="text-sm text-white/80">Revenu total clients</p>
                <p className="text-2xl font-bold">{stats.totalRevenue.toLocaleString()} FCFA</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Rechercher un utilisateur..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="px-4 py-2 border border-gray-200 rounded-xl bg-white text-sm focus:outline-none focus:ring-2 focus:ring-pink-500/20"
          >
            <option value="all">Tous les statuts</option>
            <option value="active">Actifs</option>
            <option value="blocked">Bloqués</option>
          </select>
        </div>

        {/* Users Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="rounded-xl border border-gray-200 overflow-hidden"
        >
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead>Utilisateur</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Commandes</TableHead>
                <TableHead>Dépenses</TableHead>
                <TableHead>Inscription</TableHead>
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} className="text-center py-8 text-gray-500">
                    Aucun utilisateur trouvé
                  </TableCell>
                </TableRow>
              ) : (
                filteredUsers.map((user) => (
                  <TableRow key={user.id} className="hover:bg-gray-50">
                    <TableCell>
                      <div className="flex items-center gap-3">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src="/images/user-avatar.jpg" />
                          <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-500 text-white text-sm">
                            {getInitials(user.name)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="font-medium text-gray-900">{user.name}</p>
                          <p className="text-sm text-gray-500">{user.address}</p>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Mail className="w-4 h-4" />
                          {user.email}
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Phone className="w-4 h-4" />
                          {user.phone}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4 text-gray-400" />
                        <span className="font-medium">{user.totalOrders}</span>
                      </div>
                    </TableCell>
                    <TableCell className="font-semibold text-gray-900">
                      {user.totalSpent.toLocaleString()} FCFA
                    </TableCell>
                    <TableCell className="text-sm text-gray-500">
                      {formatDate(user.registeredAt)}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant="secondary"
                        className={cn(
                          user.isBlocked
                            ? 'bg-red-100 text-red-700'
                            : user.isActive
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        )}
                      >
                        {user.isBlocked ? 'Bloqué' : user.isActive ? 'Actif' : 'Inactif'}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" size="icon">
                            <MoreHorizontal className="w-4 h-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem onClick={() => handleViewUser(user)}>
                            <Eye className="w-4 h-4 mr-2" />
                            Voir les détails
                          </DropdownMenuItem>
                          {user.isBlocked ? (
                            <DropdownMenuItem onClick={() => handleUnblockUser(user.id)}>
                              <Shield className="w-4 h-4 mr-2" />
                              Débloquer
                            </DropdownMenuItem>
                          ) : (
                            <DropdownMenuItem
                              onClick={() => handleBlockUser(user.id)}
                              className="text-red-600"
                            >
                              <ShieldOff className="w-4 h-4 mr-2" />
                              Bloquer
                            </DropdownMenuItem>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </motion.div>
      </div>

      {/* View User Details Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <div className="flex items-center justify-between">
              <DialogTitle>Détails de l'utilisateur</DialogTitle>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsViewModalOpen(false)}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </DialogHeader>

          {selectedUser && (
            <div className="space-y-6">
              {/* User Header */}
              <div className="flex items-center gap-4 pb-4 border-b">
                <Avatar className="w-20 h-20">
                  <AvatarImage src="/images/user-avatar.jpg" />
                  <AvatarFallback className="bg-gradient-to-br from-pink-400 to-purple-500 text-white text-2xl">
                    {getInitials(selectedUser.name)}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">
                    {selectedUser.name}
                  </h2>
                  <Badge
                    variant="secondary"
                    className={cn(
                      'mt-2',
                      selectedUser.isBlocked
                        ? 'bg-red-100 text-red-700'
                        : selectedUser.isActive
                        ? 'bg-green-100 text-green-700'
                        : 'bg-gray-100 text-gray-700'
                    )}
                  >
                    {selectedUser.isBlocked ? 'Utilisateur bloqué' : selectedUser.isActive ? 'Utilisateur actif' : 'Inactif'}
                  </Badge>
                </div>
              </div>

              {/* User Info Grid */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Mail className="w-4 h-4 text-gray-500" />
                    <p className="text-sm font-medium text-gray-700">Email</p>
                  </div>
                  <p className="text-gray-900">{selectedUser.email}</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Phone className="w-4 h-4 text-gray-500" />
                    <p className="text-sm font-medium text-gray-700">Téléphone</p>
                  </div>
                  <p className="text-gray-900">{selectedUser.phone}</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-4 h-4 text-gray-500" />
                    <p className="text-sm font-medium text-gray-700">Adresse</p>
                  </div>
                  <p className="text-gray-900">{selectedUser.address}</p>
                </div>

                <div className="rounded-xl bg-gray-50 p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Calendar className="w-4 h-4 text-gray-500" />
                    <p className="text-sm font-medium text-gray-700">Inscrit le</p>
                  </div>
                  <p className="text-gray-900">{formatDate(selectedUser.registeredAt)}</p>
                </div>
              </div>

              {/* Stats */}
              <div className="grid sm:grid-cols-3 gap-4">
                <div className="rounded-xl bg-gradient-to-br from-pink-50 to-purple-50 p-4 border border-pink-100">
                  <div className="flex items-center gap-2 mb-2">
                    <ShoppingCart className="w-4 h-4 text-pink-600" />
                    <p className="text-sm font-medium text-gray-700">Commandes</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {selectedUser.totalOrders}
                  </p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-green-50 to-emerald-50 p-4 border border-green-100">
                  <div className="flex items-center gap-2 mb-2">
                    <DollarSign className="w-4 h-4 text-green-600" />
                    <p className="text-sm font-medium text-gray-700">Total dépensé</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {selectedUser.totalSpent.toLocaleString()} FCFA
                  </p>
                </div>

                <div className="rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 p-4 border border-blue-100">
                  <div className="flex items-center gap-2 mb-2">
                    <Users className="w-4 h-4 text-blue-600" />
                    <p className="text-sm font-medium text-gray-700">Panier moyen</p>
                  </div>
                  <p className="text-2xl font-bold text-gray-900">
                    {selectedUser.totalOrders > 0
                      ? Math.round(selectedUser.totalSpent / selectedUser.totalOrders).toLocaleString()
                      : 0}{' '}
                    FCFA
                  </p>
                </div>
              </div>

              {/* Order History */}
              <div>
                <p className="text-sm font-medium text-gray-700 mb-3">Historique des commandes</p>
                {getUserOrders(selectedUser.id).length === 0 ? (
                  <div className="rounded-xl bg-gray-50 p-8 text-center text-gray-500">
                    <ShoppingCart className="w-12 h-12 mx-auto mb-2 text-gray-300" />
                    <p>Aucune commande</p>
                  </div>
                ) : (
                  <div className="rounded-xl border overflow-hidden">
                    <Table>
                      <TableHeader>
                        <TableRow className="bg-gray-50">
                          <TableHead>Référence</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Statut</TableHead>
                          <TableHead className="text-right">Total</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {getUserOrders(selectedUser.id).map((order) => {
                          const statusBadge =
                            order.status === 'attente'
                              ? { label: 'En attente', color: 'bg-amber-100 text-amber-700' }
                              : order.status === 'confirme'
                              ? { label: 'Confirmée', color: 'bg-blue-100 text-blue-700' }
                              : { label: 'Livrée', color: 'bg-green-100 text-green-700' };
                          return (
                            <TableRow key={order.id}>
                              <TableCell className="font-medium">{order.id}</TableCell>
                              <TableCell className="text-sm text-gray-500">
                                {formatDate(order.createdAt)}
                              </TableCell>
                              <TableCell>
                                <Badge variant="secondary" className={statusBadge.color}>
                                  {statusBadge.label}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right font-semibold">
                                {order.total.toLocaleString()} FCFA
                              </TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex justify-end gap-3 pt-4 border-t">
                {selectedUser.isBlocked ? (
                  <Button
                    onClick={() => {
                      handleUnblockUser(selectedUser.id);
                      setIsViewModalOpen(false);
                    }}
                    className="bg-green-500 hover:bg-green-600"
                  >
                    <Shield className="w-4 h-4 mr-2" />
                    Débloquer l'utilisateur
                  </Button>
                ) : (
                  <Button
                    onClick={() => {
                      handleBlockUser(selectedUser.id);
                      setIsViewModalOpen(false);
                    }}
                    variant="destructive"
                  >
                    <ShieldOff className="w-4 h-4 mr-2" />
                    Bloquer l'utilisateur
                  </Button>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
