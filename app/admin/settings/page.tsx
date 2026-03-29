"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Settings as SettingsIcon,
  Palette,
  Building2,
  CreditCard,
  Upload,
  Moon,
  Sun,
  Monitor,
  Save,
  Check,
  Image as ImageIcon,
  Type,
  Globe,
} from "lucide-react";
import { useStore } from "@/lib/store/store";
import { AdminLayout } from "@/components/dashboard/admin-layout";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export default function SettingsPage() {
  const { settings, updateSettings } = useStore();

  const [activeTab, setActiveTab] = useState<
    "general" | "appearance" | "business"
  >("general");

  // Local state for form
  const [formData, setFormData] = useState({
    websiteName: settings.websiteName,
    currency: settings.currency,
    darkMode: settings.darkMode,
    logoUrl: settings.logoUrl,
  });

  const handleSave = () => {
    updateSettings(formData);
    toast.success("Paramètres enregistrés avec succès");
  };

  const handleReset = () => {
    setFormData({
      websiteName: settings.websiteName,
      currency: settings.currency,
      darkMode: settings.darkMode,
      logoUrl: settings.logoUrl,
    });
    toast.info("Paramètres réinitialisés");
  };

  const themeOptions = [
    { value: "light", label: "Clair", icon: Sun },
    { value: "dark", label: "Sombre", icon: Moon },
    { value: "system", label: "Système", icon: Monitor },
  ];

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Paramètres</h1>
            <p className="text-gray-500 mt-1">
              Configurez les options de votre boutique
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={handleReset}>
              Réinitialiser
            </Button>
            <Button
              onClick={handleSave}
              className="bg-gradient-to-r from-pink-500 to-purple-500"
            >
              <Save className="w-4 h-4 mr-2" />
              Enregistrer
            </Button>
          </div>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as any)}
          className="space-y-4"
        >
          <TabsList className="grid w-full max-w-md grid-cols-3">
            <TabsTrigger value="general">
              <SettingsIcon className="w-4 h-4 mr-2" />
              Général
            </TabsTrigger>
            <TabsTrigger value="appearance">
              <Palette className="w-4 h-4 mr-2" />
              Apparence
            </TabsTrigger>
            <TabsTrigger value="business">
              <Building2 className="w-4 h-4 mr-2" />
              Business
            </TabsTrigger>
          </TabsList>

          {/* General Settings */}
          <TabsContent value="general" className="space-y-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Building2 className="w-5 h-5 text-pink-500" />
                  Informations de la boutique
                </CardTitle>
                <CardDescription>
                  Configurez les informations de base de votre boutique
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="websiteName">Nom de la boutique</Label>
                  <div className="relative">
                    <Type className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="websiteName"
                      className="pl-10"
                      value={formData.websiteName}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          websiteName: e.target.value,
                        })
                      }
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="logoUrl">URL du logo</Label>
                  <div className="relative">
                    <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input
                      id="logoUrl"
                      className="pl-10"
                      value={formData.logoUrl}
                      onChange={(e) =>
                        setFormData({ ...formData, logoUrl: e.target.value })
                      }
                      placeholder="/images/logo.png"
                    />
                  </div>
                </div>

                {/* Logo Preview */}
                {formData.logoUrl && (
                  <div className="rounded-lg border p-4">
                    <Label className="text-sm">Aperçu du logo</Label>
                    <div className="mt-2 h-16 flex items-center gap-4">
                      <div className="w-16 h-16 rounded-lg bg-gray-100 flex items-center justify-center">
                        <ImageIcon className="w-8 h-8 text-gray-300" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-gray-500 truncate">
                          {formData.logoUrl}
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <Label>Langue</Label>
                  <Select defaultValue="fr">
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="fr">Français</SelectItem>
                      <SelectItem value="en">English</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Appearance Settings */}
          <TabsContent value="appearance" className="space-y-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Palette className="w-5 h-5 text-pink-500" />
                  Thème et apparence
                </CardTitle>
                <CardDescription>
                  Personnalisez l'apparence de votre boutique
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Dark Mode Toggle */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center">
                      {formData.darkMode ? (
                        <Moon className="w-5 h-5 text-pink-600" />
                      ) : (
                        <Sun className="w-5 h-5 text-pink-600" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">Mode sombre</p>
                      <p className="text-sm text-gray-500">
                        Activer le thème sombre pour l'interface
                      </p>
                    </div>
                  </div>
                  <Switch
                    checked={formData.darkMode}
                    onCheckedChange={(checked) =>
                      setFormData({ ...formData, darkMode: checked })
                    }
                  />
                </div>

                <Separator />

                {/* Theme Preview */}
                <div className="space-y-3">
                  <Label>Mode d'affichage</Label>
                  <div className="grid grid-cols-3 gap-3">
                    {themeOptions.map((option) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() => {
                            if (option.value === "dark") {
                              setFormData({ ...formData, darkMode: true });
                            } else if (option.value === "light") {
                              setFormData({ ...formData, darkMode: false });
                            }
                          }}
                          className={`p-4 rounded-xl border-2 transition-all ${
                            (option.value === "dark" && formData.darkMode) ||
                            (option.value === "light" && !formData.darkMode)
                              ? "border-pink-500 bg-pink-50"
                              : "border-gray-200 hover:border-gray-300"
                          }`}
                        >
                          <div className="flex flex-col items-center gap-2">
                            <Icon
                              className={`w-6 h-6 ${
                                (option.value === "dark" &&
                                  formData.darkMode) ||
                                (option.value === "light" && !formData.darkMode)
                                  ? "text-pink-600"
                                  : "text-gray-400"
                              }`}
                            />
                            <span className="text-sm font-medium">
                              {option.label}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <Separator />

                {/* Color Scheme Info */}
                <div className="rounded-xl bg-gradient-to-br from-pink-50 to-purple-50 p-4 border border-pink-100">
                  <div className="flex items-start gap-3">
                    <Palette className="w-5 h-5 text-pink-600 mt-0.5" />
                    <div>
                      <p className="font-medium text-pink-900">
                        Schéma de couleurs
                      </p>
                      <p className="text-sm text-pink-700 mt-1">
                        Les couleurs principales (rose et violet) sont utilisées
                        dans tout le tableau de bord pour une identité visuelle
                        cohérente.
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Business Settings */}
          <TabsContent value="business" className="space-y-4">
            <Card className="border-0 shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-pink-500" />
                  Paramètres commerciaux
                </CardTitle>
                <CardDescription>
                  Configurez les options commerciales de votre boutique
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="currency">Devise</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Select
                      value={formData.currency}
                      onValueChange={(value) =>
                        setFormData({ ...formData, currency: value })
                      }
                    >
                      <SelectTrigger className="pl-10">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="FCFA">FCFA - Franc CFA</SelectItem>
                        <SelectItem value="EUR">EUR - Euro</SelectItem>
                        <SelectItem value="USD">USD - Dollar US</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <p className="text-xs text-gray-500">
                    La devise actuelle est le {formData.currency}
                  </p>
                </div>

                <Separator />

                {/* Business Info Cards */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-xl bg-gray-50 p-4"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-green-100 flex items-center justify-center">
                        <Check className="w-5 h-5 text-green-600" />
                      </div>
                      <div>
                        <p className="font-medium">Statut de la boutique</p>
                        <p className="text-sm text-gray-500">En ligne</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Votre boutique est actuellement visible par les clients
                    </p>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-xl bg-gray-50 p-4"
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-lg bg-blue-100 flex items-center justify-center">
                        <Globe className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="font-medium">Zone de livraison</p>
                        <p className="text-sm text-gray-500">Abidjan, CI</p>
                      </div>
                    </div>
                    <p className="text-xs text-gray-500">
                      Livraison disponible à Abidjan et environs
                    </p>
                  </motion.div>
                </div>

                <Separator />

                {/* Tax Settings */}
                <div className="space-y-2">
                  <Label>Taxes</Label>
                  <div className="rounded-xl border p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">TVA incluse</p>
                        <p className="text-sm text-gray-500">
                          Les prix affichés incluent la TVA
                        </p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Additional Settings Sections */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Notifications Settings */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>
                Gérez vos préférences de notification
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Nouvelles commandes</p>
                  <p className="text-sm text-gray-500">
                    Recevoir une notification pour chaque nouvelle commande
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Stock faible</p>
                  <p className="text-sm text-gray-500">
                    Être alerté quand un produit a un stock faible
                  </p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium">Nouveaux clients</p>
                  <p className="text-sm text-gray-500">
                    Notification lors de l'inscription d'un nouveau client
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>

          {/* Security Settings */}
          <Card className="border-0 shadow-sm">
            <CardHeader>
              <CardTitle>Sécurité</CardTitle>
              <CardDescription>
                Gérez les paramètres de sécurité de votre compte
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Mot de passe</Label>
                <Button variant="outline" className="w-full">
                  Changer le mot de passe
                </Button>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label>Authentification à deux facteurs</Label>
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-500">
                    Ajoutez une couche de sécurité supplémentaire
                  </p>
                  <Switch />
                </div>
              </div>
              <Separator />
              <div className="space-y-2">
                <Label>Sessions actives</Label>
                <div className="rounded-lg bg-gray-50 p-3">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium">Session actuelle</p>
                      <p className="text-xs text-gray-500">
                        Connecté depuis Abidjan, Côte d'Ivoire
                      </p>
                    </div>
                    <Badge className="bg-green-100 text-green-700">
                      Active
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </AdminLayout>
  );
}
