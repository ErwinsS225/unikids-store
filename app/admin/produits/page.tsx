'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Package, AlertCircle } from 'lucide-react';
import { useStore, Product } from '@/lib/store/store';
import { AdminLayout } from '@/components/dashboard/admin-layout';
import { ProductsTable } from '@/components/tables/products-table';
import { ProductFormModal } from '@/components/forms/product-form-modal';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [productToDelete, setProductToDelete] = useState<Product | null>(null);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setIsFormModalOpen(true);
  };

  const handleEditProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsFormModalOpen(true);
  };

  const handleViewProduct = (product: Product) => {
    setSelectedProduct(product);
    setIsViewModalOpen(true);
  };

  const handleDeleteClick = (product: Product) => {
    setProductToDelete(product);
    setIsDeleteDialogOpen(true);
  };

  const handleConfirmDelete = () => {
    if (productToDelete) {
      deleteProduct(productToDelete.id);
      toast.success('Produit supprimé avec succès');
      setIsDeleteDialogOpen(false);
      setProductToDelete(null);
    }
  };

  const handleFormSubmit = (data: Omit<Product, 'id' | 'createdAt'>) => {
    if (selectedProduct) {
      updateProduct(selectedProduct.id, data);
      toast.success('Produit mis à jour avec succès');
    } else {
      addProduct(data);
      toast.success('Produit ajouté avec succès');
    }
    setIsFormModalOpen(false);
    setSelectedProduct(null);
  };

  const lowStockCount = products.filter((p) => p.stock < 10).length;

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Produits</h1>
            <p className="text-gray-500 mt-1">
              Gérez votre catalogue de produits
            </p>
          </div>
          <Button
            onClick={handleAddProduct}
            className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600"
          >
            <Plus className="w-4 h-4 mr-2" />
            Ajouter un produit
          </Button>
        </div>

        {/* Alert for low stock */}
        {lowStockCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-orange-50 border border-orange-200 rounded-xl p-4 flex items-center gap-3"
          >
            <AlertCircle className="w-5 h-5 text-orange-600 flex-shrink-0" />
            <div className="flex-1">
              <p className="text-sm font-medium text-orange-900">
                {lowStockCount} produit(s) ont un stock faible
              </p>
              <p className="text-xs text-orange-700">
                Pensez à réapprovisionner ces articles
              </p>
            </div>
          </motion.div>
        )}

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-pink-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Total produits</p>
                <p className="text-2xl font-bold text-gray-900">{products.length}</p>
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
                <p className="text-sm text-gray-500">Pack Basique</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.packType === 'basique').length}
                </p>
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
              <div className="w-10 h-10 rounded-lg bg-purple-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Pack Debout</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.packType === 'debout').length}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-100 flex items-center justify-center">
                <Package className="w-5 h-5 text-amber-600" />
              </div>
              <div>
                <p className="text-sm text-gray-500">Pack Caviar</p>
                <p className="text-2xl font-bold text-gray-900">
                  {products.filter((p) => p.packType === 'caviar').length}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Products Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <ProductsTable
            products={products}
            onEdit={handleEditProduct}
            onDelete={handleDeleteClick}
            onView={handleViewProduct}
          />
        </motion.div>
      </div>

      {/* Add/Edit Product Modal */}
      <ProductFormModal
        open={isFormModalOpen}
        onOpenChange={setIsFormModalOpen}
        product={selectedProduct}
        onSubmit={handleFormSubmit}
      />

      {/* View Product Modal */}
      <Dialog open={isViewModalOpen} onOpenChange={setIsViewModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Détails du produit</DialogTitle>
          </DialogHeader>
          {selectedProduct && (
            <div className="space-y-4">
              <div className="aspect-video rounded-lg bg-gray-100 flex items-center justify-center">
                <Package className="w-16 h-16 text-gray-300" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {selectedProduct.name}
                </h3>
                <div className="flex gap-2 mt-2">
                  <Badge variant="secondary">{selectedProduct.category}</Badge>
                  <Badge
                    variant="secondary"
                    className="capitalize"
                  >
                    Pack {selectedProduct.packType}
                  </Badge>
                  {selectedProduct.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
              <p className="text-gray-600">{selectedProduct.description}</p>
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-sm text-gray-500">Prix</p>
                  <p className="text-xl font-bold text-gray-900">
                    {selectedProduct.price.toLocaleString()} FCFA
                  </p>
                </div>
                <div className="rounded-lg bg-gray-50 p-3">
                  <p className="text-sm text-gray-500">Stock</p>
                  <p className="text-xl font-bold text-gray-900">
                    {selectedProduct.stock} unités
                  </p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Supprimer le produit</DialogTitle>
            <DialogDescription>
              Êtes-vous sûr de vouloir supprimer ce produit ? Cette action ne peut pas
              être annulée.
            </DialogDescription>
          </DialogHeader>
          {productToDelete && (
            <div className="py-4">
              <p className="font-medium">{productToDelete.name}</p>
            </div>
          )}
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsDeleteDialogOpen(false)}
            >
              Annuler
            </Button>
            <Button
              variant="destructive"
              onClick={handleConfirmDelete}
            >
              Supprimer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
