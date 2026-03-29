import { create } from "zustand";
import { persist } from "zustand/middleware";

// Types
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  image?: string;
  category: string;
  size?: string;
  packType: "basique" | "debout" | "caviar";
  pack_type: "basique" | "debout" | "caviar"; // Alias for backward compatibility
  stock: number;
  tags: string[];
  createdAt: string;
  isNew?: boolean;
  isBestseller?: boolean;
  isPromo?: boolean;
  promoPercent?: number;
  soldIndividually: boolean; // Nouveau champ : vente hors pack
  individualPrice?: number; // Prix individuel (peut être différent du prix pack)
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderProduct {
  productId: string;
  name: string;
  quantity: number;
  price: number;
}

export interface Order {
  id: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  products: OrderProduct[];
  packType: "basique" | "debout" | "caviar";
  packPrice: number;
  total: number;
  status: "attente" | "confirme" | "livree";
  address: string;
  phone: string;
  createdAt: string;
  updatedAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  registeredAt: string;
  totalOrders: number;
  totalSpent: number;
  isActive: boolean;
  isBlocked: boolean;
}

export interface Pack {
  id: string;
  name: string;
  price: number;
  description: string;
  allowedCategories: string[];
  maxItems: number | null;
  color: string;
  minThreshold?: number;
}

export interface Promotion {
  id: string;
  name: string;
  description: string;
  discount: number;
  startDate: string;
  endDate: string;
  isActive: boolean;
  applicableProducts: string[];
}

export interface CMSContent {
  heroSlider: HeroSlide[];
  homepageSections: HomepageSection[];
}

export interface HeroSlide {
  id: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  isActive: boolean;
}

export interface HomepageSection {
  id: string;
  title: string;
  content: string;
  imageUrl?: string;
  order: number;
}

export interface Notification {
  id: string;
  type: "order" | "stock" | "user" | "system";
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface Settings {
  currency: string;
  websiteName: string;
  darkMode: boolean;
  logoUrl: string;
}

// Initial Data
const initialProducts: Product[] = [
  {
    id: "1",
    name: "Body Coton Bio - Blanc",
    description: "Body en coton biologique doux pour bébé, manches courtes",
    price: 5000,
    images: ["/images/products/body-blanc.jpg"],
    category: "Bodies",
    packType: "basique",
    pack_type: "basique",
    stock: 45,
    tags: ["nouveau", "bio"],
    createdAt: "2024-01-15T10:00:00Z",
    isNew: true,
    isBestseller: false,
    isPromo: false,
    soldIndividually: true,
    individualPrice: 5000,
  },
  {
    id: "2",
    name: "Body Coton Bio - Rose",
    description: "Body en coton biologique doux pour bébé, couleur rose pastel",
    price: 5000,
    images: ["/images/products/body-rose.jpg"],
    category: "Bodies",
    packType: "basique",
    pack_type: "basique",
    stock: 38,
    tags: ["bio"],
    createdAt: "2024-01-15T10:00:00Z",
    isNew: false,
    isBestseller: true,
    isPromo: false,
    soldIndividually: true,
    individualPrice: 5000,
  },
  {
    id: "3",
    name: "Body Coton Bio - Bleu",
    description: "Body en coton biologique doux pour bébé, couleur bleu ciel",
    price: 5000,
    images: ["/images/products/body-bleu.jpg"],
    category: "Bodies",
    packType: "basique",
    pack_type: "basique",
    stock: 52,
    tags: ["bio", "promo"],
    createdAt: "2024-01-16T10:00:00Z",
    isNew: false,
    isBestseller: false,
    isPromo: true,
    soldIndividually: true,
    individualPrice: 4500,
  },
  {
    id: "4",
    name: "Gilet Tricoté - Blanc",
    description: "Gilet tricoté main, doux et chaud pour bébé",
    price: 8500,
    images: ["/images/products/gilet-blanc.jpg"],
    category: "Gilets",
    packType: "debout",
    pack_type: "debout",
    stock: 20,
    tags: ["nouveau"],
    createdAt: "2024-01-17T10:00:00Z",
    isNew: true,
    isBestseller: false,
    isPromo: false,
  },
  {
    id: "5",
    name: "Ensemble Naissance Premium",
    description:
      "Ensemble complet pour la naissance: body, grenouillère, bonnet et chaussons",
    price: 15000,
    images: ["/images/products/ensemble-premium.jpg"],
    category: "Ensembles",
    packType: "caviar",
    pack_type: "caviar",
    stock: 15,
    tags: ["premium", "naissance"],
    createdAt: "2024-01-18T10:00:00Z",
    isNew: false,
    isBestseller: true,
    isPromo: false,
  },
  {
    id: "6",
    name: "Grenouillère Velours - Étoiles",
    description: "Grenouillère en velours doux avec motif étoiles",
    price: 7500,
    images: ["/images/products/grenouille-etoiles.jpg"],
    category: "Grenouillères",
    packType: "debout",
    pack_type: "debout",
    stock: 28,
    tags: ["tendance"],
    createdAt: "2024-01-19T10:00:00Z",
    isNew: false,
    isBestseller: true,
    isPromo: false,
  },
  {
    id: "7",
    name: "Bonnet Tricoté - Blanc",
    description: "Bonnet en tricot doux pour protéger bébé du froid",
    price: 3000,
    images: ["/images/products/bonnet-blanc.jpg"],
    category: "Accessoires",
    packType: "basique",
    pack_type: "basique",
    stock: 60,
    tags: [],
    createdAt: "2024-01-20T10:00:00Z",
    isNew: false,
    isBestseller: false,
    isPromo: false,
  },
  {
    id: "8",
    name: "Chaussons Coton - Rose",
    description: "Chaussons en coton doux avec semelles antidérapantes",
    price: 2500,
    images: ["/images/products/chaussons-rose.jpg"],
    category: "Accessoires",
    packType: "basique",
    pack_type: "basique",
    stock: 75,
    tags: ["promo"],
    createdAt: "2024-01-21T10:00:00Z",
    isNew: false,
    isBestseller: false,
    isPromo: true,
  },
  {
    id: "9",
    name: "Pyjama Coton Bio - Lapin",
    description: "Pyjama en coton biologique avec motif lapin mignon",
    price: 6500,
    images: ["/images/products/pyjama-lapin.jpg"],
    category: "Pyjamas",
    packType: "debout",
    pack_type: "debout",
    stock: 32,
    tags: ["bio", "mignon"],
    createdAt: "2024-01-22T10:00:00Z",
    isNew: true,
    isBestseller: false,
    isPromo: false,
  },
  {
    id: "10",
    name: "Coffret Cadeau Luxe",
    description:
      "Coffret cadeau premium avec 5 pièces: body, grenouillère, bonnet, chaussons et doudou",
    price: 25000,
    images: ["/images/products/coffret-luxe.jpg"],
    category: "Coffrets",
    packType: "caviar",
    pack_type: "caviar",
    stock: 8,
    tags: ["premium", "cadeau", "luxe"],
    createdAt: "2024-01-23T10:00:00Z",
    isNew: false,
    isBestseller: true,
    isPromo: false,
  },
  {
    id: "11",
    name: "Turbulette Été - Coton",
    description: "Gigoteuse légère en coton pour les nuits d'été",
    price: 9000,
    images: ["/images/products/turbulette-ete.jpg"],
    category: "Literie",
    packType: "debout",
    pack_type: "debout",
    stock: 22,
    tags: ["été"],
    createdAt: "2024-01-24T10:00:00Z",
    isNew: false,
    isBestseller: false,
    isPromo: false,
  },
  {
    id: "12",
    name: "Bavoirs Coton Bio - Lot de 3",
    description: "Lot de 3 bavoirs en coton biologique, faciles à laver",
    price: 4500,
    images: ["/images/products/bavoirs-lot.jpg"],
    category: "Accessoires",
    packType: "basique",
    pack_type: "basique",
    stock: 55,
    tags: ["bio", "pratique"],
    createdAt: "2024-01-25T10:00:00Z",
    isNew: false,
    isBestseller: false,
    isPromo: false,
  },
];

const initialOrders: Order[] = [
  {
    id: "CMD001",
    userId: "1",
    customerName: "Marie Kouamé",
    customerEmail: "marie.kouame@email.ci",
    products: [
      {
        productId: "1",
        name: "Body Coton Bio - Blanc",
        quantity: 2,
        price: 5000,
      },
      {
        productId: "7",
        name: "Bonnet Tricoté - Blanc",
        quantity: 1,
        price: 3000,
      },
    ],
    packType: "basique",
    packPrice: 12500,
    total: 25500,
    status: "livree",
    address: "Cocody, Abidjan",
    phone: "+225 07 07 07 07 07",
    createdAt: "2024-03-20T08:30:00Z",
    updatedAt: "2024-03-22T14:00:00Z",
  },
  {
    id: "CMD002",
    userId: "2",
    customerName: "Fatou Diallo",
    customerEmail: "fatou.diallo@email.ci",
    products: [
      {
        productId: "5",
        name: "Ensemble Naissance Premium",
        quantity: 1,
        price: 15000,
      },
      {
        productId: "10",
        name: "Coffret Cadeau Luxe",
        quantity: 1,
        price: 25000,
      },
    ],
    packType: "caviar",
    packPrice: 20000,
    total: 60000,
    status: "confirme",
    address: "Marcory, Abidjan",
    phone: "+225 05 05 05 05 05",
    createdAt: "2024-03-22T10:15:00Z",
    updatedAt: "2024-03-23T09:00:00Z",
  },
  {
    id: "CMD003",
    userId: "3",
    customerName: "Aminata Traoré",
    customerEmail: "aminata.traore@email.ci",
    products: [
      {
        productId: "6",
        name: "Grenouillère Velours - Étoiles",
        quantity: 2,
        price: 7500,
      },
      {
        productId: "9",
        name: "Pyjama Coton Bio - Lapin",
        quantity: 1,
        price: 6500,
      },
    ],
    packType: "debout",
    packPrice: 16500,
    total: 38000,
    status: "attente",
    address: "Yopougon, Abidjan",
    phone: "+225 01 01 01 01 01",
    createdAt: "2024-03-24T14:20:00Z",
    updatedAt: "2024-03-24T14:20:00Z",
  },
  {
    id: "CMD004",
    userId: "4",
    customerName: "Brigitte Assi",
    customerEmail: "brigitte.assi@email.ci",
    products: [
      {
        productId: "2",
        name: "Body Coton Bio - Rose",
        quantity: 3,
        price: 5000,
      },
      {
        productId: "8",
        name: "Chaussons Coton - Rose",
        quantity: 2,
        price: 2500,
      },
    ],
    packType: "basique",
    packPrice: 12500,
    total: 30000,
    status: "confirme",
    address: "Treichville, Abidjan",
    phone: "+225 04 04 04 04 04",
    createdAt: "2024-03-25T09:45:00Z",
    updatedAt: "2024-03-25T16:30:00Z",
  },
  {
    id: "CMD005",
    userId: "5",
    customerName: "Sarah Koné",
    customerEmail: "sarah.kone@email.ci",
    products: [
      {
        productId: "10",
        name: "Coffret Cadeau Luxe",
        quantity: 2,
        price: 25000,
      },
    ],
    packType: "caviar",
    packPrice: 20000,
    total: 70000,
    status: "attente",
    address: "Plateau, Abidjan",
    phone: "+225 06 06 06 06 06",
    createdAt: "2024-03-26T11:00:00Z",
    updatedAt: "2024-03-26T11:00:00Z",
  },
  {
    id: "CMD006",
    userId: "1",
    customerName: "Marie Kouamé",
    customerEmail: "marie.kouame@email.ci",
    products: [
      {
        productId: "11",
        name: "Turbulette Été - Coton",
        quantity: 1,
        price: 9000,
      },
      {
        productId: "12",
        name: "Bavoirs Coton Bio - Lot de 3",
        quantity: 2,
        price: 4500,
      },
    ],
    packType: "debout",
    packPrice: 16500,
    total: 34500,
    status: "livree",
    address: "Cocody, Abidjan",
    phone: "+225 07 07 07 07 07",
    createdAt: "2024-03-18T15:30:00Z",
    updatedAt: "2024-03-20T10:00:00Z",
  },
  {
    id: "CMD007",
    userId: "6",
    customerName: "Pauline Yao",
    customerEmail: "pauline.yao@email.ci",
    products: [
      {
        productId: "4",
        name: "Gilet Tricoté - Blanc",
        quantity: 1,
        price: 8500,
      },
      {
        productId: "3",
        name: "Body Coton Bio - Bleu",
        quantity: 2,
        price: 5000,
      },
    ],
    packType: "basique",
    packPrice: 12500,
    total: 31000,
    status: "attente",
    address: "Koumassi, Abidjan",
    phone: "+225 02 02 02 02 02",
    createdAt: "2024-03-27T08:00:00Z",
    updatedAt: "2024-03-27T08:00:00Z",
  },
  {
    id: "CMD008",
    userId: "7",
    customerName: "Aïcha Bamba",
    customerEmail: "aicha.bamba@email.ci",
    products: [
      {
        productId: "5",
        name: "Ensemble Naissance Premium",
        quantity: 1,
        price: 15000,
      },
    ],
    packType: "debout",
    packPrice: 16500,
    total: 31500,
    status: "confirme",
    address: "Adjamé, Abidjan",
    phone: "+225 09 09 09 09 09",
    createdAt: "2024-03-27T12:30:00Z",
    updatedAt: "2024-03-28T09:00:00Z",
  },
];

const initialUsers: User[] = [
  {
    id: "1",
    name: "Marie Kouamé",
    email: "marie.kouame@email.ci",
    phone: "+225 07 07 07 07 07",
    address: "Cocody, Abidjan",
    registeredAt: "2024-01-10T08:00:00Z",
    totalOrders: 2,
    totalSpent: 60000,
    isActive: true,
    isBlocked: false,
  },
  {
    id: "2",
    name: "Fatou Diallo",
    email: "fatou.diallo@email.ci",
    phone: "+225 05 05 05 05 05",
    address: "Marcory, Abidjan",
    registeredAt: "2024-01-15T10:30:00Z",
    totalOrders: 1,
    totalSpent: 60000,
    isActive: true,
    isBlocked: false,
  },
  {
    id: "3",
    name: "Aminata Traoré",
    email: "aminata.traore@email.ci",
    phone: "+225 01 01 01 01 01",
    address: "Yopougon, Abidjan",
    registeredAt: "2024-02-01T14:00:00Z",
    totalOrders: 1,
    totalSpent: 38000,
    isActive: true,
    isBlocked: false,
  },
  {
    id: "4",
    name: "Brigitte Assi",
    email: "brigitte.assi@email.ci",
    phone: "+225 04 04 04 04 04",
    address: "Treichville, Abidjan",
    registeredAt: "2024-02-10T09:00:00Z",
    totalOrders: 1,
    totalSpent: 30000,
    isActive: true,
    isBlocked: false,
  },
  {
    id: "5",
    name: "Sarah Koné",
    email: "sarah.kone@email.ci",
    phone: "+225 06 06 06 06 06",
    address: "Plateau, Abidjan",
    registeredAt: "2024-02-15T11:30:00Z",
    totalOrders: 1,
    totalSpent: 70000,
    isActive: true,
    isBlocked: false,
  },
  {
    id: "6",
    name: "Pauline Yao",
    email: "pauline.yao@email.ci",
    phone: "+225 02 02 02 02 02",
    address: "Koumassi, Abidjan",
    registeredAt: "2024-02-20T16:00:00Z",
    totalOrders: 1,
    totalSpent: 31000,
    isActive: true,
    isBlocked: false,
  },
  {
    id: "7",
    name: "Aïcha Bamba",
    email: "aicha.bamba@email.ci",
    phone: "+225 09 09 09 09 09",
    address: "Adjamé, Abidjan",
    registeredAt: "2024-03-01T08:30:00Z",
    totalOrders: 1,
    totalSpent: 31500,
    isActive: true,
    isBlocked: false,
  },
];

const initialPacks: Pack[] = [
  {
    id: "basique",
    name: "Pack Basique",
    price: 12500,
    description: "Jusqu'à 10 articles au prix fixe de 12 500 FCFA",
    allowedCategories: ["Bodies", "Accessoires"],
    maxItems: 10,
    color: "#3B82F6",
  },
  {
    id: "debout",
    name: "Pack Debout",
    price: 16500,
    description: "Jusqu'à 10 articles au prix fixe de 16 500 FCFA",
    allowedCategories: ["Bodies", "Grenouillères", "Pyjamas", "Accessoires"],
    maxItems: 10,
    color: "#8B5CF6",
  },
  {
    id: "caviar",
    name: "Pack Caviar",
    price: 20000,
    description: "Articles illimités, prix réels, minimum 20 000 FCFA",
    allowedCategories: ["Ensembles", "Coffrets", "Literie"],
    maxItems: null,
    color: "#F59E0B",
    minThreshold: 20000,
  },
];

const initialPromotions: Promotion[] = [
  {
    id: "1",
    name: "Promo Naissance",
    description: "15% de réduction sur tous les articles de naissance",
    discount: 15,
    startDate: "2024-03-01T00:00:00Z",
    endDate: "2024-04-30T23:59:59Z",
    isActive: true,
    applicableProducts: ["1", "2", "3", "5", "7", "8"],
  },
  {
    id: "2",
    name: "Offre Spéciale Coton Bio",
    description: "10% de réduction sur toute la gamme bio",
    discount: 10,
    startDate: "2024-03-15T00:00:00Z",
    endDate: "2024-04-15T23:59:59Z",
    isActive: true,
    applicableProducts: ["1", "2", "3", "9", "12"],
  },
];

const initialCMSContent: CMSContent = {
  heroSlider: [
    {
      id: "1",
      title: "Bienvenue chez BabyChic",
      subtitle: "Des vêtements premium pour les tout-petits",
      ctaText: "Découvrir la collection",
      ctaLink: "/produits",
      imageUrl: "/images/hero/slide1.jpg",
      isActive: true,
    },
    {
      id: "2",
      title: "Nouvelle Collection 2024",
      subtitle: "Douceur et élégance pour votre bébé",
      ctaText: "Voir les nouveautés",
      ctaLink: "/nouveautes",
      imageUrl: "/images/hero/slide2.jpg",
      isActive: true,
    },
    {
      id: "3",
      title: "Packs Cadeaux Exceptionnels",
      subtitle: "Des packs uniques à partir de 12 500 FCFA",
      ctaText: "Découvrir les packs",
      ctaLink: "/packs",
      imageUrl: "/images/hero/slide3.jpg",
      isActive: true,
    },
  ],
  homepageSections: [
    {
      id: "1",
      title: "Nos Meilleures Ventes",
      content: "Découvrez les articles préférés de nos clients",
      imageUrl: "/images/sections/bestsellers.jpg",
      order: 1,
    },
    {
      id: "2",
      title: "Collection Bio",
      content: "Des matières naturelles et respectueuses de la peau de bébé",
      imageUrl: "/images/sections/bio.jpg",
      order: 2,
    },
    {
      id: "3",
      title: "Idées Cadeaux",
      content: "Des coffrets élégants pour toutes les occasions",
      imageUrl: "/images/sections/cadeaux.jpg",
      order: 3,
    },
  ],
};

const initialNotifications: Notification[] = [
  {
    id: "1",
    type: "order",
    title: "Nouvelle commande",
    message: "La commande CMD007 a été passée par Pauline Yao",
    isRead: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    type: "stock",
    title: "Stock faible",
    message: "Le produit 'Coffret Cadeau Luxe' n'a plus que 8 unités en stock",
    isRead: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: "3",
    type: "order",
    title: "Commande confirmée",
    message: "La commande CMD008 a été confirmée",
    isRead: true,
    createdAt: new Date().toISOString(),
  },
];

const initialSettings: Settings = {
  currency: "FCFA",
  websiteName: "BabyChic",
  darkMode: false,
  logoUrl: "/images/logo.png",
};

// Store State and Actions
interface DashboardState {
  // Data
  products: Product[];
  orders: Order[];
  users: User[];
  packs: Pack[];
  promotions: Promotion[];
  cmsContent: CMSContent;
  notifications: Notification[];
  settings: Settings;

  // Cart State
  cart: CartItem[];
  selectedPack: PackType | null;

  // Wishlist State
  wishlist: Product[];

  // UI State
  sidebarOpen: boolean;
  selectedProduct: Product | null;
  selectedOrder: Order | null;
  selectedUser: User | null;

  // Products Actions
  addProduct: (product: Omit<Product, "id" | "createdAt">) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  setSelectedProduct: (product: Product | null) => void;

  // Orders Actions
  updateOrderStatus: (id: string, status: Order["status"]) => void;
  setSelectedOrder: (order: Order | null) => void;

  // Users Actions
  blockUser: (id: string) => void;
  unblockUser: (id: string) => void;
  setSelectedUser: (user: User | null) => void;

  // Packs Actions
  updatePack: (id: string, pack: Partial<Pack>) => void;
  setSelectedPack: (pack: PackType | null) => void;

  // Promotions Actions
  addPromotion: (promotion: Omit<Promotion, "id">) => void;
  updatePromotion: (id: string, promotion: Partial<Promotion>) => void;
  deletePromotion: (id: string) => void;
  togglePromotion: (id: string) => void;

  // CMS Actions
  updateHeroSlide: (id: string, slide: Partial<HeroSlide>) => void;
  updateHomepageSection: (
    id: string,
    section: Partial<HomepageSection>,
  ) => void;

  // Notifications Actions
  markNotificationAsRead: (id: string) => void;
  markAllNotificationsAsRead: () => void;
  addNotification: (
    notification: Omit<Notification, "id" | "createdAt">,
  ) => void;

  // Settings Actions
  updateSettings: (settings: Partial<Settings>) => void;

  // Cart Actions
  addToCart: (product: Product, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  getCartItemQuantity: (productId: string) => number;
  getTotalCartItems: () => number;
  clearCart: () => void;

  // Payment State
  pendingOrder: {
    cart: CartItem[];
    total: number;
    customerInfo: any;
  } | null;
  setPendingOrder: (
    order: {
      cart: CartItem[];
      total: number;
      customerInfo: any;
    } | null,
  ) => void;

  // Wishlist Actions
  toggleWishlist: (product: Product) => void;

  // UI Actions
  toggleSidebar: () => void;
}

export const useStore = create<DashboardState>()(
  persist(
    (set, get) => ({
      // Initial Data
      products: initialProducts,
      orders: initialOrders,
      users: initialUsers,
      packs: initialPacks,
      promotions: initialPromotions,
      cmsContent: initialCMSContent,
      notifications: initialNotifications,
      settings: initialSettings,

      // Cart State
      cart: [],
      selectedPack: null,

      // Wishlist State
      wishlist: [],

      // UI State
      sidebarOpen: true,
      selectedProduct: null,
      selectedOrder: null,
      selectedUser: null,

      // Products Actions
      addProduct: (product) => {
        const newProduct: Product = {
          ...product,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({ products: [...state.products, newProduct] }));
        get().addNotification({
          type: "system",
          title: "Produit ajouté",
          message: `Le produit "${product.name}" a été ajouté avec succès`,
          isRead: false,
        });
      },

      updateProduct: (id, product) => {
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...product } : p,
          ),
        }));
      },

      deleteProduct: (id) => {
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        }));
      },

      setSelectedProduct: (product) => set({ selectedProduct: product }),

      // Orders Actions
      updateOrderStatus: (id, status) => {
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id
              ? { ...o, status, updatedAt: new Date().toISOString() }
              : o,
          ),
        }));
        get().addNotification({
          type: "order",
          title: "Statut de commande mis à jour",
          message: `La commande ${id} est maintenant ${status}`,
          isRead: false,
        });
      },

      setSelectedOrder: (order) => set({ selectedOrder: order }),

      // Users Actions
      blockUser: (id) => {
        set((state) => ({
          users: state.users.map((u) =>
            u.id === id ? { ...u, isBlocked: true, isActive: false } : u,
          ),
        }));
      },

      unblockUser: (id) => {
        set((state) => ({
          users: state.users.map((u) =>
            u.id === id ? { ...u, isBlocked: false, isActive: true } : u,
          ),
        }));
      },

      setSelectedUser: (user) => set({ selectedUser: user }),

      // Packs Actions
      updatePack: (id, pack) => {
        set((state) => ({
          packs: state.packs.map((p) => (p.id === id ? { ...p, ...pack } : p)),
        }));
      },

      // Promotions Actions
      addPromotion: (promotion) => {
        const newPromotion: Promotion = {
          ...promotion,
          id: Date.now().toString(),
        };
        set((state) => ({ promotions: [...state.promotions, newPromotion] }));
      },

      updatePromotion: (id, promotion) => {
        set((state) => ({
          promotions: state.promotions.map((p) =>
            p.id === id ? { ...p, ...promotion } : p,
          ),
        }));
      },

      deletePromotion: (id) => {
        set((state) => ({
          promotions: state.promotions.filter((p) => p.id !== id),
        }));
      },

      togglePromotion: (id) => {
        set((state) => ({
          promotions: state.promotions.map((p) =>
            p.id === id ? { ...p, isActive: !p.isActive } : p,
          ),
        }));
      },

      // CMS Actions
      updateHeroSlide: (id, slide) => {
        set((state) => ({
          cmsContent: {
            ...state.cmsContent,
            heroSlider: state.cmsContent.heroSlider.map((s) =>
              s.id === id ? { ...s, ...slide } : s,
            ),
          },
        }));
      },

      updateHomepageSection: (id, section) => {
        set((state) => ({
          cmsContent: {
            ...state.cmsContent,
            homepageSections: state.cmsContent.homepageSections.map((s) =>
              s.id === id ? { ...s, ...section } : s,
            ),
          },
        }));
      },

      // Notifications Actions
      markNotificationAsRead: (id) => {
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, isRead: true } : n,
          ),
        }));
      },

      markAllNotificationsAsRead: () => {
        set((state) => ({
          notifications: state.notifications.map((n) => ({
            ...n,
            isRead: true,
          })),
        }));
      },

      addNotification: (notification) => {
        const newNotification: Notification = {
          ...notification,
          id: Date.now().toString(),
          createdAt: new Date().toISOString(),
        };
        set((state) => ({
          notifications: [newNotification, ...state.notifications],
        }));
      },

      // Settings Actions
      updateSettings: (settings) => {
        set((state) => ({ settings: { ...state.settings, ...settings } }));
      },

      // Packs Actions
      setSelectedPack: (pack) => set({ selectedPack: pack }),

      // Cart Actions
      addToCart: (product, quantity = 1) => {
        let success = false;
        let message = "";

        set((state) => {
          const existingItem = state.cart.find(
            (item) => item.product.id === product.id,
          );
          if (existingItem) {
            success = true;
            message = `${product.name} (quantité mise à jour)`;
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }
          success = true;
          message = `${product.name} ajouté au panier`;
          return {
            cart: [...state.cart, { product, quantity }],
          };
        });

        return { success, message };
      },

      removeFromCart: (productId) => {
        set((state) => ({
          cart: state.cart.filter((item) => item.product.id !== productId),
        }));
      },

      getCartItemQuantity: (productId) => {
        const state = get();
        const item = state.cart.find((item) => item.product.id === productId);
        return item ? item.quantity : 0;
      },

      getTotalCartItems: () => {
        const state = get();
        return state.cart.reduce((sum, item) => sum + item.quantity, 0);
      },

      clearCart: () => {
        set({ cart: [] });
      },

      // Payment State
      pendingOrder: null,
      setPendingOrder: (order) => {
        set({ pendingOrder: order });
      },

      // Wishlist Actions
      toggleWishlist: (product) => {
        const state = get();
        const isWishlisted = state.wishlist.some(
          (item) => item.id === product.id,
        );
        if (isWishlisted) {
          set({
            wishlist: state.wishlist.filter((item) => item.id !== product.id),
          });
        } else {
          set({ wishlist: [...state.wishlist, product] });
        }
      },

      // UI Actions
      toggleSidebar: () =>
        set((state) => ({ sidebarOpen: !state.sidebarOpen })),
    }),
    {
      name: "baby-chic-admin-storage",
      partialize: (state) => ({
        products: state.products,
        orders: state.orders,
        users: state.users,
        packs: state.packs,
        promotions: state.promotions,
        cmsContent: state.cmsContent,
        settings: state.settings,
        notifications: state.notifications,
        cart: state.cart,
        selectedPack: state.selectedPack,
        wishlist: state.wishlist,
      }),
    },
  ),
);

// Aliased exports for backward compatibility
export const useAdminStore = useStore;

// UI Store for onboarding and UI state
interface UIState {
  hasSeenOnboarding: boolean;
  setHasSeenOnboarding: (value: boolean) => void;
}

export const useUIStore = create<UIState>()(
  persist(
    (set) => ({
      hasSeenOnboarding: false,
      setHasSeenOnboarding: (value) => set({ hasSeenOnboarding: value }),
    }),
    {
      name: "baby-chic-ui-storage",
    },
  ),
);

// Auth Store
interface AuthState {
  user: { id: string; name: string; email: string } | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (name: string, email: string, password: string) => boolean;
  logout: () => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      isAuthenticated: false,
      login: (email) => {
        // Simulated login
        set({
          user: { id: "1", name: "Utilisateur", email },
          isAuthenticated: true,
        });
        return true;
      },
      register: (name, email) => {
        // Simulated registration
        set({
          user: { id: "1", name, email },
          isAuthenticated: true,
        });
        return true;
      },
      logout: () => {
        set({ user: null, isAuthenticated: false });
      },
    }),
    {
      name: "baby-chic-auth-storage",
    },
  ),
);

// Cart Store (separate for compatibility)
interface CartState2 {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  total: () => number;
}

export const useCartStore = create<CartState2>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity = 1) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.product.id === product.id,
          );
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item,
              ),
            };
          }
          return {
            items: [...state.items, { id: product.id, product, quantity }],
          };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        }));
      },
      updateQuantity: (productId, quantity) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item,
          ),
        }));
      },
      clearCart: () => {
        set({ items: [] });
      },
      total: () => {
        return get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0,
        );
      },
    }),
    {
      name: "baby-chic-cart-storage",
    },
  ),
);

// Wishlist Store
interface WishlistState {
  items: Product[];
  addItem: (product: Product) => void;
  removeItem: (productId: string) => void;
  toggle: (product: Product) => void;
  isInWishlist: (productId: string) => boolean;
  isWishlisted: (productId: string) => boolean;
  clearWishlist: () => void;
}

export const useWishlistStore = create<WishlistState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product) => {
        set((state) => ({
          items: [...state.items, product],
        }));
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.id !== productId),
        }));
      },
      toggle: (product) => {
        const state = get();
        if (state.isInWishlist(product.id)) {
          state.removeItem(product.id);
        } else {
          state.addItem(product);
        }
      },
      isInWishlist: (productId) => {
        return get().items.some((item) => item.id === productId);
      },
      isWishlisted: (productId) => {
        return get().items.some((item) => item.id === productId);
      },
      clearWishlist: () => {
        set({ items: [] });
      },
    }),
    {
      name: "baby-chic-wishlist-storage",
    },
  ),
);
