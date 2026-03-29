"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Image,
  Type,
  Plus,
  Edit2,
  Trash2,
  MoveUp,
  MoveDown,
  Eye,
  EyeOff,
  Link as LinkIcon,
  X,
  Layout,
  Sliders,
} from "lucide-react";
import { useStore, HeroSlide, HomepageSection } from "@/lib/store/store";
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
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner";

export default function CMSPage() {
  const { cmsContent, updateHeroSlide, updateHomepageSection } = useStore();

  const [activeTab, setActiveTab] = useState<"slider" | "sections">("slider");

  // Hero Slide State
  const [editingSlide, setEditingSlide] = useState<HeroSlide | null>(null);
  const [isSlideModalOpen, setIsSlideModalOpen] = useState(false);
  const [slideFormData, setSlideFormData] = useState<HeroSlide>({
    id: "",
    title: "",
    subtitle: "",
    ctaText: "",
    ctaLink: "",
    imageUrl: "",
    isActive: true,
  });

  // Homepage Section State
  const [editingSection, setEditingSection] = useState<HomepageSection | null>(
    null,
  );
  const [isSectionModalOpen, setIsSectionModalOpen] = useState(false);
  const [sectionFormData, setSectionFormData] = useState<HomepageSection>({
    id: "",
    title: "",
    content: "",
    imageUrl: "",
    order: 0,
  });

  // Hero Slide Handlers
  const handleEditSlide = (slide: HeroSlide) => {
    setEditingSlide(slide);
    setSlideFormData(slide);
    setIsSlideModalOpen(true);
  };

  const handleSaveSlide = () => {
    if (!slideFormData.title || !slideFormData.ctaText) {
      toast.error("Veuillez remplir les champs obligatoires");
      return;
    }
    updateHeroSlide(slideFormData.id, slideFormData);
    toast.success("Slide mise à jour avec succès");
    setIsSlideModalOpen(false);
  };

  const handleToggleSlide = (slideId: string) => {
    const slide = cmsContent.heroSlider.find((s) => s.id === slideId);
    if (slide) {
      updateHeroSlide(slideId, { isActive: !slide.isActive });
      toast.success(slide.isActive ? "Slide désactivée" : "Slide activée");
    }
  };

  // Homepage Section Handlers
  const handleEditSection = (section: HomepageSection) => {
    setEditingSection(section);
    setSectionFormData(section);
    setIsSectionModalOpen(true);
  };

  const handleSaveSection = () => {
    if (!sectionFormData.title || !sectionFormData.content) {
      toast.error("Veuillez remplir les champs obligatoires");
      return;
    }
    updateHomepageSection(sectionFormData.id, sectionFormData);
    toast.success("Section mise à jour avec succès");
    setIsSectionModalOpen(false);
  };

  const handleMoveSection = (sectionId: string, direction: "up" | "down") => {
    const sections = cmsContent.homepageSections;
    const index = sections.findIndex((s) => s.id === sectionId);

    if (
      (direction === "up" && index === 0) ||
      (direction === "down" && index === sections.length - 1)
    ) {
      return;
    }

    const newSections = [...sections];
    const temp = newSections[index];
    const newIndex = direction === "up" ? index - 1 : index + 1;
    newSections[index] = newSections[newIndex];
    newSections[newIndex] = temp;

    // Update orders
    newSections.forEach((section, idx) => {
      updateHomepageSection(section.id, { ...section, order: idx });
    });

    toast.success("Section déplacée");
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">CMS</h1>
            <p className="text-gray-500 mt-1">
              Gérez le contenu de votre site web
            </p>
          </div>
        </div>

        {/* Tabs */}
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as any)}
          className="space-y-4"
        >
          <TabsList className="grid w-full max-w-md grid-cols-2">
            <TabsTrigger value="slider">
              <Image className="w-4 h-4 mr-2" />
              Slider Hero
            </TabsTrigger>
            <TabsTrigger value="sections">
              <Layout className="w-4 h-4 mr-2" />
              Sections Page
            </TabsTrigger>
          </TabsList>

          {/* Hero Slider Tab */}
          <TabsContent value="slider" className="space-y-4">
            <div className="grid gap-6 md:grid-cols-2">
              {cmsContent.heroSlider.map((slide, index) => (
                <motion.div
                  key={slide.id}
                  key={slide.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card
                    className={`border-0 shadow-lg overflow-hidden ${!slide.isActive ? "opacity-60" : ""}`}
                  >
                    <div className="aspect-video bg-gradient-to-br from-pink-100 to-purple-100 relative">
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Image className="w-12 h-12 text-gray-300" />
                      </div>
                      <div className="absolute top-2 right-2 flex gap-2">
                        <Button
                          variant="secondary"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => handleToggleSlide(slide.id)}
                        >
                          {slide.isActive ? (
                            <Eye className="w-4 h-4" />
                          ) : (
                            <EyeOff className="w-4 h-4" />
                          )}
                        </Button>
                        <Button
                          variant="secondary"
                          size="icon"
                          className="w-8 h-8"
                          onClick={() => handleEditSlide(slide)}
                        >
                          <Edit2 className="w-4 h-4" />
                        </Button>
                      </div>
                      {!slide.isActive && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <Badge variant="secondary">Désactivée</Badge>
                        </div>
                      )}
                    </div>
                    <CardContent className="p-4 space-y-3">
                      <div>
                        <h3 className="font-semibold text-lg">{slide.title}</h3>
                        <p className="text-sm text-gray-500">
                          {slide.subtitle}
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <LinkIcon className="w-4 h-4" />
                        <span>{slide.ctaText}</span>
                        <span className="text-gray-400">→</span>
                        <span className="text-gray-400 truncate">
                          {slide.ctaLink}
                        </span>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Homepage Sections Tab */}
          <TabsContent value="sections" className="space-y-4">
            <div className="space-y-4">
              {cmsContent.homepageSections
                .sort((a, b) => a.order - b.order)
                .map((section, index) => (
                  <motion.div
                    key={section.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="border-0 shadow-sm">
                      <CardContent className="p-4">
                        <div className="flex items-center gap-4">
                          <div className="flex flex-col gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8"
                              onClick={() =>
                                handleMoveSection(section.id, "up")
                              }
                              disabled={index === 0}
                            >
                              <MoveUp className="w-4 h-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="w-8 h-8"
                              onClick={() =>
                                handleMoveSection(section.id, "down")
                              }
                              disabled={
                                index === cmsContent.homepageSections.length - 1
                              }
                            >
                              <MoveDown className="w-4 h-4" />
                            </Button>
                          </div>

                          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-pink-100 to-purple-100 flex items-center justify-center flex-shrink-0">
                            <Image className="w-8 h-8 text-pink-600" />
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2">
                              <h3 className="font-semibold text-lg">
                                {section.title}
                              </h3>
                              <Badge variant="secondary">
                                Ordre: {index + 1}
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-500 truncate">
                              {section.content}
                            </p>
                          </div>

                          <div className="flex gap-2">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => handleEditSection(section)}
                            >
                              <Edit2 className="w-4 h-4 mr-1" />
                              Modifier
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Preview Section */}
        <Card className="border-0 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sliders className="w-5 h-5 text-pink-500" />
              Aperçu du contenu
            </CardTitle>
            <CardDescription>
              Visualisez comment le contenu apparaîtra sur le site
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              {/* Hero Slider Preview */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Slider Hero (actif)
                </h3>
                <div className="relative aspect-video rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 overflow-hidden">
                  {cmsContent.heroSlider
                    .filter((s) => s.isActive)
                    .map((slide, index) => (
                      <div
                        key={slide.id}
                        className={`absolute inset-0 flex flex-col items-center justify-center text-white p-8 transition-opacity duration-500 ${
                          index === 0 ? "opacity-100" : "opacity-0"
                        }`}
                      >
                        <h2 className="text-3xl font-bold text-center mb-2">
                          {slide.title}
                        </h2>
                        <p className="text-lg text-white/80 text-center mb-6">
                          {slide.subtitle}
                        </p>
                        <Button className="bg-white text-pink-600 hover:bg-white/90">
                          {slide.ctaText}
                        </Button>
                      </div>
                    ))}
                </div>
              </div>

              {/* Homepage Sections Preview */}
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-3">
                  Sections de page
                </h3>
                <div className="space-y-4">
                  {cmsContent.homepageSections
                    .sort((a, b) => a.order - b.order)
                    .map((section) => (
                      <div
                        key={section.id}
                        className="rounded-xl border p-4 flex items-center gap-4"
                      >
                        <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center flex-shrink-0">
                          <Image className="w-6 h-6 text-gray-400" />
                        </div>
                        <div>
                          <h4 className="font-medium">{section.title}</h4>
                          <p className="text-sm text-gray-500">
                            {section.content}
                          </p>
                        </div>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Edit Slide Modal */}
      <Dialog open={isSlideModalOpen} onOpenChange={setIsSlideModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier la slide</DialogTitle>
            <DialogDescription>
              Configurez le contenu de votre slide hero
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="slide-title">Titre *</Label>
              <Input
                id="slide-title"
                value={slideFormData.title}
                onChange={(e) =>
                  setSlideFormData({ ...slideFormData, title: e.target.value })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="slide-subtitle">Sous-titre</Label>
              <Input
                id="slide-subtitle"
                value={slideFormData.subtitle}
                onChange={(e) =>
                  setSlideFormData({
                    ...slideFormData,
                    subtitle: e.target.value,
                  })
                }
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="slide-cta">Texte du CTA *</Label>
                <Input
                  id="slide-cta"
                  value={slideFormData.ctaText}
                  onChange={(e) =>
                    setSlideFormData({
                      ...slideFormData,
                      ctaText: e.target.value,
                    })
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="slide-link">Lien du CTA</Label>
                <Input
                  id="slide-link"
                  value={slideFormData.ctaLink}
                  onChange={(e) =>
                    setSlideFormData({
                      ...slideFormData,
                      ctaLink: e.target.value,
                    })
                  }
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="slide-image">URL de l'image</Label>
              <Input
                id="slide-image"
                value={slideFormData.imageUrl}
                onChange={(e) =>
                  setSlideFormData({
                    ...slideFormData,
                    imageUrl: e.target.value,
                  })
                }
                placeholder="/images/hero/slide1.jpg"
              />
            </div>

            <div className="flex items-center gap-2">
              <Switch
                id="slide-active"
                checked={slideFormData.isActive}
                onCheckedChange={(checked) =>
                  setSlideFormData({ ...slideFormData, isActive: checked })
                }
              />
              <Label htmlFor="slide-active">Slide active</Label>
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsSlideModalOpen(false)}
            >
              Annuler
            </Button>
            <Button
              onClick={handleSaveSlide}
              className="bg-gradient-to-r from-pink-500 to-purple-500"
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Section Modal */}
      <Dialog open={isSectionModalOpen} onOpenChange={setIsSectionModalOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Modifier la section</DialogTitle>
            <DialogDescription>
              Configurez le contenu de cette section
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="section-title">Titre *</Label>
              <Input
                id="section-title"
                value={sectionFormData.title}
                onChange={(e) =>
                  setSectionFormData({
                    ...sectionFormData,
                    title: e.target.value,
                  })
                }
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="section-content">Contenu *</Label>
              <Textarea
                id="section-content"
                value={sectionFormData.content}
                onChange={(e) =>
                  setSectionFormData({
                    ...sectionFormData,
                    content: e.target.value,
                  })
                }
                rows={4}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="section-image">URL de l'image</Label>
              <Input
                id="section-image"
                value={sectionFormData.imageUrl}
                onChange={(e) =>
                  setSectionFormData({
                    ...sectionFormData,
                    imageUrl: e.target.value,
                  })
                }
                placeholder="/images/sections/section1.jpg"
              />
            </div>
          </div>

          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => setIsSectionModalOpen(false)}
            >
              Annuler
            </Button>
            <Button
              onClick={handleSaveSection}
              className="bg-gradient-to-r from-pink-500 to-purple-500"
            >
              Enregistrer
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
