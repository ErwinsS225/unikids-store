'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Megaphone,
  Plus,
  Edit2,
  Trash2,
  ToggleLeft,
  ToggleRight,
  Percent,
  Calendar,
  Tag,
  X,
  Sparkles,
  Clock,
  Gift,
} from 'lucide-react';
import { useStore, Promotion, Product } from '@/lib/store/store';
import { AdminLayout } from '@/components/dashboard/admin-layout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export default function MarketingPage() {
  const { promotions, products, addPromotion, updatePromotion, deletePromotion, togglePromotion } = useStore();
  
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [editingPromotion, setEditingPromotion] = useState<Promotion | null>(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    discount: 10,
    startDate: '',
    endDate: '',
    applicableProducts: [] as string[],
  });

  const activePromotions = promotions.filter((p) => p.isActive);
  const expiredPromotions = promotions.filter((p) => !p.isActive);

  const handleCreatePromotion = () => {
    setFormData({
      name: '',
      description: '',
      discount: 10,
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      applicableProducts: [],
    });
    setEditingPromotion(null);
    setIsCreateModalOpen(true);
  };

  const handleEditPromotion = (promotion: Promotion) => {
    setFormData({
      name: promotion.name,
      description: promotion.description,
      discount: promotion.discount,
      startDate: promotion.startDate.split('T')[0],
      endDate: promotion.endDate.split('T')[0],
      applicableProducts: promotion.applicableProducts,
    });
    setEditingPromotion(promotion);
    setIsEditModalOpen(true);
  };

  const handleSavePromotion = () => {
    if (!formData.name || !formData.endDate) {
      toast.error('Veuillez remplir tous les champs obligatoires');
      return;
    }

    const promotionData = {
      name: formData.name,
      description: formData.description,
      discount: formData.discount,
      startDate: new Date(formData.startDate).toISOString(),
      endDate: new Date(formData.endDate).toISOString(),
      isActive: true,
      applicableProducts: formData.applicableProducts,
    };

    if (editingPromotion) {
      updatePromotion(editingPromotion.id, promotionData);
      toast.success('Promotion mise à jour avec succès');
    } else {
      addPromotion(promotionData);
      toast.success('Promotion créée avec succès');
    }

    setIsCreateModalOpen(false);
    setIsEditModalOpen(false);
  };

  const handleDeletePromotion = (id: string) => {
    deletePromotion(id);
    toast.success('Promotion supprimée');
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  const getProductsCount = (applicableProducts: string[]) => {
    if (applicableProducts.length === 0) return products.length;
    return applicableProducts.length;
  };

  const PromotionForm = ({ onClose }: { onClose: () => void }) => (
    <div className="space-y-4">
      <div className="space-y-2">
        <Label htmlFor="name">Nom de la promotion</Label>
        <Input
          id="name"
          placeholder="Ex: Promo Naissance"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Description</Label>
        <Textarea
          id="description"
          placeholder="Décrivez la promotion..."
          rows={3}
          value={formData.description}
          onChange={(e) => setFormData({ ...formData, description: e.target.value })}
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="discount">Réduction (%)</Label>
          <Input
            id="discount"
            type="number"
            min="1"
            max="100"
            value={formData.discount}
            onChange={(e) => setFormData({ ...formData, discount: Number(e.target.value) })}
          />
        </div>

        <div className="space-y-2">
          <Label>Statut</Label>
          <div className="flex items-center gap-2 h-10">
            <Switch
              checked={formData.startDate !== ''}
              onCheckedChange={(checked) => {
                if (!checked) {
                  setFormData({ ...formData, startDate: '' });
                } else {
                  setFormData({ ...formData, startDate: new Date().toISOString().split('T')[0] });
                }
              }}
            />
            <span className="text-sm text-gray-600">Active</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="startDate">Date de début</Label>
          <Input
            id="startDate"
            type="date"
            value={formData.startDate}
            onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="endDate">Date de fin</Label>
          <Input
            id="endDate"
            type="date"
            value={formData.endDate}
            onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label>Produits applicables</Label>
        <div className="rounded-lg border max-h-48 overflow-y-auto p-3">
          <div className="space-y-2">
            {products.map((product) => (
              <div
                key={product.id}
                className="flex items-center gap-2"
              >
                <Checkbox
                  id={product.id}
                  checked={formData.applicableProducts.includes(product.id)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setFormData({
                        ...formData,
                        applicableProducts: [...formData.applicableProducts, product.id],
                      });
                    } else {
                      setFormData({
                        ...formData,
                        applicableProducts: formData.applicableProducts.filter(
                          (id) => id !== product.id
                        ),
                      });
                    }
                  }}
                />
                <label
                  htmlFor={product.id}
                  className="text-sm text-gray-700 cursor-pointer"
                >
                  {product.name}
                </label>
              </div>
            ))}
          </div>
        </div>
        <p className="text-xs text-gray-500">
          Laissez vide pour appliquer à tous les produits
        </p>
      </div>

      <DialogFooter className="pt-4">
        <Button variant="outline" onClick={onClose}>
          Annuler
        </Button>
        <Button
          onClick={handleSavePromotion}
          className="bg-gradient-to-r from-pink-500 to-purple-500"
        >
          {editingPromotion ? 'Mettre à jour' : 'Créer'}
        </Button>
      </DialogFooter>
    </div>
  );

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Marketing</h1>
            <p className="text-gray-500 mt-1">
              Gérez vos promotions et campagnes marketing
            </p>
          </div>
          <Button
            onClick={handleCreatePromotion}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Nouvelle promotion
          </Button>
        </div>

        {/* Stats */}
        <div className="grid gap-4 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-gradient-to-br from-pink-500 to-purple-500 rounded-xl p-6 shadow-sm text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <Megaphone className="w-6 h-6" />
              <p className="text-white/80">Promotions actives</p>
            </div>
            <p className="text-4xl font-bold">{activePromotions.length}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-gradient-to-br from-amber-500 to-orange-500 rounded-xl p-6 shadow-sm text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <Percent className="w-6 h-6" />
              <p className="text-white/80">Réduction moyenne</p>
            </div>
            <p className="text-4xl font-bold">
              {activePromotions.length > 0
                ? Math.round(
                    activePromotions.reduce((sum, p) => sum + p.discount, 0) /
                      activePromotions.length
                  )
                : 0}
              %
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl p-6 shadow-sm text-white"
          >
            <div className="flex items-center gap-3 mb-2">
              <Tag className="w-6 h-6" />
              <p className="text-white/80">Produits en promo</p>
            </div>
            <p className="text-4xl font-bold">
              {activePromotions.reduce((sum, p) => sum + getProductsCount(p.applicableProducts), 0)}
            </p>
          </motion.div>
        </div>

        {/* Active Promotions */}
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-pink-500" />
            Promotions actives
          </h2>
          {activePromotions.length === 0 ? (
            <Card className="border-0 shadow-sm">
              <CardContent className="py-12 text-center text-gray-500">
                <Megaphone className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p>Aucune promotion active</p>
                <Button
                  variant="link"
                  onClick={handleCreatePromotion}
                  className="text-pink-600"
                >
                  Créer votre première promotion
                </Button>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6 md:grid-cols-2">
              {activePromotions.map((promotion) => (
                <motion.div
                  key={promotion.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <Card className="border-0 shadow-lg overflow-hidden">
                    <div className="h-2 bg-gradient-to-r from-pink-500 to-purple-500" />
                    <CardHeader>
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                            <Percent className="w-6 h-6 text-pink-600" />
                          </div>
                          <div>
                            <CardTitle className="text-lg">{promotion.name}</CardTitle>
                            <CardDescription className="text-xs mt-1">
                              {getProductsCount(promotion.applicableProducts)} produits
                            </CardDescription>
                          </div>
                        </div>
                        <Badge className="bg-green-100 text-green-700">
                          Active
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      <p className="text-sm text-gray-600">{promotion.description}</p>

                      <div className="flex items-center justify-between p-3 rounded-lg bg-gradient-to-r from-pink-50 to-purple-50">
                        <div className="flex items-center gap-2">
                          <Percent className="w-5 h-5 text-pink-600" />
                          <span className="text-2xl font-bold text-pink-600">
                            {promotion.discount}%
                          </span>
                          <span className="text-sm text-gray-500">de réduction</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 text-sm text-gray-500">
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          <span>Début: {formatDate(promotion.startDate)}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          <span>Fin: {formatDate(promotion.endDate)}</span>
                        </div>
                      </div>

                      <div className="flex justify-end gap-2 pt-2 border-t">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleEditPromotion(promotion)}
                        >
                          <Edit2 className="w-4 h-4 mr-1" />
                          Modifier
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => togglePromotion(promotion.id)}
                        >
                          <ToggleLeft className="w-4 h-4 mr-1" />
                          Désactiver
                        </Button>
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => handleDeletePromotion(promotion.id)}
                          className="text-red-600 hover:text-red-700"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Inactive Promotions */}
        {expiredPromotions.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <Clock className="w-5 h-5 text-gray-400" />
              Promotions désactivées
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {expiredPromotions.map((promotion) => (
                <Card key={promotion.id} className="border-0 shadow-sm opacity-75">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div>
                        <CardTitle className="text-lg">{promotion.name}</CardTitle>
                        <CardDescription>
                          {formatDate(promotion.endDate)}
                        </CardDescription>
                      </div>
                      <Badge variant="secondary">Désactivée</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => togglePromotion(promotion.id)}
                      >
                        <ToggleRight className="w-4 h-4 mr-1" />
                        Réactiver
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleDeletePromotion(promotion.id)}
                        className="text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create Promotion Modal */}
      <Dialog open={isCreateModalOpen} onOpenChange={setIsCreateModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Créer une nouvelle promotion</DialogTitle>
            <DialogDescription>
              Configurez une nouvelle offre promotionnelle pour vos produits
            </DialogDescription>
          </DialogHeader>
          <PromotionForm onClose={() => setIsCreateModalOpen(false)} />
        </DialogContent>
      </Dialog>

      {/* Edit Promotion Modal */}
      <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Modifier la promotion</DialogTitle>
            <DialogDescription>
              Mettez à jour les détails de votre promotion
            </DialogDescription>
          </DialogHeader>
          <PromotionForm onClose={() => setIsEditModalOpen(false)} />
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
