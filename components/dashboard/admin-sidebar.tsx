"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  Gift,
  BarChart3,
  Megaphone,
  FileText,
  Settings as SettingsIcon,
  ChevronLeft,
  ChevronRight,
  Baby,
} from "lucide-react";
import { useStore } from "@/lib/store/store";
import { cn } from "@/lib/utils";

const menuItems = [
  { icon: LayoutDashboard, label: "Tableau de bord", href: "/admin" },
  { icon: Package, label: "Produits", href: "/admin/produits" },
  { icon: ShoppingCart, label: "Commandes", href: "/admin/commandes" },
  { icon: Users, label: "Utilisateurs", href: "/admin/utilisateurs" },
  { icon: Gift, label: "Packs", href: "/admin/packs" },
  { icon: BarChart3, label: "Statistiques", href: "/admin/statistiques" },
  { icon: Megaphone, label: "Marketing", href: "/admin/marketing" },
  { icon: FileText, label: "CMS", href: "/admin/cms" },
  { icon: SettingsIcon, label: "Paramètres", href: "/admin/settings" },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const { sidebarOpen, toggleSidebar } = useStore();

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={toggleSidebar}
        />
      )}

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: sidebarOpen ? 280 : 80,
          x: sidebarOpen ? 0 : -200,
        }}
        className={cn(
          "fixed left-0 top-0 h-full bg-white border-r border-gray-200 z-50 transition-all duration-300 ease-in-out",
          "lg:translate-x-0",
          !sidebarOpen && "lg:-translate-x-[200px]",
        )}
      >
        {/* Logo */}
        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
          <motion.div
            animate={{ opacity: sidebarOpen ? 1 : 0 }}
            className="flex items-center gap-2 overflow-hidden"
          >
            <div className="w-8 h-8 bg-gradient-to-br from-pink-400 to-purple-500 rounded-lg flex items-center justify-center">
              <Baby className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-gray-900 whitespace-nowrap">
              BabyChic
            </span>
          </motion.div>
          <button
            onClick={toggleSidebar}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            {sidebarOpen ? (
              <ChevronLeft className="w-5 h-5 text-gray-500" />
            ) : (
              <ChevronRight className="w-5 h-5 text-gray-500" />
            )}
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          <ul className="space-y-1">
            {menuItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200",
                      "hover:bg-gradient-to-r hover:from-pink-50 hover:to-purple-50",
                      isActive
                        ? "bg-gradient-to-r from-pink-500 to-purple-500 text-white shadow-lg shadow-pink-500/30"
                        : "text-gray-600",
                    )}
                  >
                    <Icon className="w-5 h-5 flex-shrink-0" />
                    <motion.span
                      animate={{
                        opacity: sidebarOpen ? 1 : 0,
                        width: sidebarOpen ? "auto" : 0,
                      }}
                      className="font-medium whitespace-nowrap overflow-hidden"
                    >
                      {item.label}
                    </motion.span>
                    {isActive && (
                      <motion.div
                        layoutId="activeIndicator"
                        className="ml-auto w-1.5 h-1.5 bg-white rounded-full"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200">
          <div
            className={cn(
              "bg-gradient-to-br from-pink-50 to-purple-50 rounded-xl p-3",
              !sidebarOpen && "p-2",
            )}
          >
            <motion.div
              animate={{ opacity: sidebarOpen ? 1 : 0 }}
              className="overflow-hidden"
            >
              <p className="text-xs font-medium text-gray-600">
                Besoin d'aide ?
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Consultez notre documentation
              </p>
            </motion.div>
          </div>
        </div>
      </motion.aside>
    </>
  );
}
