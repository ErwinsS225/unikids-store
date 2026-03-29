"use client";

import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Product } from "@/lib/store/store";

interface ProductFormModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product?: Product | null;
  onSubmit: (data: Omit<Product, "id" | "createdAt">) => void;
}

const categories = [
  "Bodies",
  "Gilets",
  "Ensembles",
  "Grenouillères",
  "Accessoires",
  "Pyjamas",
  "Coffrets",
  "Literie",
];

const packTypes = [
  { value: "basique", label: "Pack Basique" },
  { value: "debout", label: "Pack Debout" },
  { value: "caviar", label: "Pack Caviar" },
];

export function ProductFormModal({
  open,
  onOpenChange,
  product,
  onSubmit,
}: ProductFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<Omit<Product, "id" | "createdAt">>({
    defaultValues: {
      name: "",
      description: "",
      price: 0,
      category: "",
      packType: "basique",
      stock: 0,
      tags: [],
      images: [],
      soldIndividually: false,
      individualPrice: 0,
    },
  });

  useEffect(() => {
    if (product) {
      reset(product);
    } else {
      reset({
        name: "",
        description: "",
        price: 0,
        category: "",
        packType: "basique",
        stock: 0,
        tags: [],
        images: [],
      });
    }
  }, [product, reset]);

  const handleSubmitForm = (data: Omit<Product, "id" | "createdAt">) => {
    onSubmit(data);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>
            {product ? "Modifier le produit" : "Ajouter un produit"}
          </DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleSubmitForm)} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name">Nom du produit</Label>
              <Input
                id="name"
                placeholder="Ex: Body Coton Bio - Blanc"
                {...register("name", { required: "Le nom est requis" })}
              />
              {errors.name && (
                <p className="text-sm text-red-600">{errors.name.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Catégorie</Label>
              <Select
                value={watch("category")}
                onValueChange={(value) => setValue("category", value)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sélectionner une catégorie" />
                </SelectTrigger>
                <SelectContent>
                  {categories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.category && (
                <p className="text-sm text-red-600">
                  {errors.category.message}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Décrivez le produit..."
              rows={3}
              {...register("description", {
                required: "La description est requise",
              })}
            />
            {errors.description && (
              <p className="text-sm text-red-600">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="price">Prix (FCFA)</Label>
              <Input
                id="price"
                type="number"
                placeholder="0"
                {...register("price", {
                  required: "Le prix est requis",
                  min: { value: 0, message: "Le prix doit être positif" },
                })}
              />
              {errors.price && (
                <p className="text-sm text-red-600">{errors.price.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="stock">Stock</Label>
              <Input
                id="stock"
                type="number"
                placeholder="0"
                {...register("stock", {
                  required: "Le stock est requis",
                  min: { value: 0, message: "Le stock doit être positif" },
                })}
              />
              {errors.stock && (
                <p className="text-sm text-red-600">{errors.stock.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="packType">Type de Pack</Label>
              <Select
                value={watch("packType")}
                onValueChange={(value: "basique" | "debout" | "caviar") =>
                  setValue("packType", value)
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {packTypes.map((pack) => (
                    <SelectItem key={pack.value} value={pack.value}>
                      {pack.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.packType && (
                <p className="text-sm text-red-600">
                  {errors.packType.message}
                </p>
              )}
            </div>
          </div>

          {/* Vente individuelle */}
          <div className="rounded-xl border p-4 space-y-3 bg-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <Label className="font-semibold">Vendu individuellement</Label>
                <p className="text-xs text-gray-500">
                  Permettre l'achat de ce produit hors pack
                </p>
              </div>
              <Switch
                checked={watch("soldIndividually")}
                onCheckedChange={(checked) =>
                  setValue("soldIndividually", checked)
                }
              />
            </div>

            {watch("soldIndividually") && (
              <div className="space-y-2">
                <Label htmlFor="individualPrice">
                  Prix de vente individuel (FCFA)
                </Label>
                <Input
                  id="individualPrice"
                  type="number"
                  placeholder="Ex: 2000"
                  {...register("individualPrice", {
                    min: { value: 0, message: "Le prix doit être positif" },
                  })}
                />
                <p className="text-xs text-gray-500">
                  Prix pour un achat unique (peut être différent du prix pack)
                </p>
              </div>
            )}
          </div>

          <div className="space-y-2">
            <Label>Tags (séparés par des virgules)</Label>
            <Input
              placeholder="nouveau, promo, bio"
              defaultValue={watch("tags")?.join(", ")}
              onChange={(e) => {
                const tags = e.target.value
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean);
                setValue("tags", tags);
              }}
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
            >
              Annuler
            </Button>
            <Button
              type="submit"
              className="bg-gradient-to-r from-pink-500 to-purple-500"
            >
              {product ? "Mettre à jour" : "Ajouter"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
