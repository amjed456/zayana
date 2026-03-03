"use client"

import { create } from "zustand"
import type { User, Store, Product, CartItem, SoldProduct, Filters } from "./types"

// --- Mock Data ---
const mockStores: Store[] = [
  {
    id: "store-1",
    name: "Urban Threads",
    ownerId: "owner-1",
    description: "Contemporary fashion for the modern individual. Curated collections from urban designers.",
    image: "/images/store-1.jpg",
    onSale: true,
    salePercentage: 30,
  },
  {
    id: "store-2",
    name: "Sole & Stitched",
    ownerId: "owner-2",
    description: "Premium leather goods and footwear crafted with traditional techniques.",
    image: "/images/store-2.jpg",
    onSale: true,
    salePercentage: 20,
  },
  {
    id: "store-3",
    name: "Breeze Boutique",
    ownerId: "owner-3",
    description: "Light, airy summer collections and resort wear for sun-seekers.",
    image: "/images/store-3.jpg",
    onSale: false,
  },
  {
    id: "store-4",
    name: "Alpine Wardrobe",
    ownerId: "owner-4",
    description: "Premium winter collections, coats, and cold-weather essentials.",
    image: "/images/store-4.jpg",
    onSale: true,
    salePercentage: 15,
  },
]

const mockProducts: Product[] = [
  {
    id: "prod-1",
    storeId: "store-1",
    storeName: "Urban Threads",
    name: "Linen Blend Blazer",
    description: "A relaxed-fit linen blend blazer perfect for layering.",
    price: 189,
    salePrice: 132,
    image: "/images/prod-1.jpg",
    category: "men",
    season: "summer",
    color: "Beige",
    size: "M",
    trending: true,
  },
  {
    id: "prod-2",
    storeId: "store-1",
    storeName: "Urban Threads",
    name: "Wide Leg Trousers",
    description: "High-waisted wide leg trousers in soft cotton.",
    price: 120,
    image: "/images/prod-2.jpg",
    category: "women",
    season: "summer",
    color: "Brown",
    size: "S",
    trending: true,
  },
  {
    id: "prod-3",
    storeId: "store-2",
    storeName: "Sole & Stitched",
    name: "Leather Chelsea Boots",
    description: "Handcrafted Italian leather Chelsea boots with a slim profile.",
    price: 295,
    salePrice: 236,
    image: "/images/prod-3.jpg",
    category: "men",
    season: "winter",
    color: "Brown",
    size: "L",
    trending: true,
  },
  {
    id: "prod-4",
    storeId: "store-2",
    storeName: "Sole & Stitched",
    name: "Suede Crossbody Bag",
    description: "Minimalist suede crossbody bag with brass hardware.",
    price: 175,
    image: "/images/prod-4.jpg",
    category: "women",
    season: "all",
    color: "Tan",
    size: "One Size",
    trending: true,
  },
  {
    id: "prod-5",
    storeId: "store-3",
    storeName: "Breeze Boutique",
    name: "Cotton Maxi Dress",
    description: "Flowy cotton maxi dress with a relaxed silhouette.",
    price: 145,
    image: "/images/prod-5.jpg",
    category: "women",
    season: "summer",
    color: "White",
    size: "M",
    trending: true,
  },
  {
    id: "prod-6",
    storeId: "store-3",
    storeName: "Breeze Boutique",
    name: "Linen Camp Collar Shirt",
    description: "Breathable linen camp collar shirt for warm days.",
    price: 95,
    image: "/images/prod-6.jpg",
    category: "men",
    season: "summer",
    color: "Cream",
    size: "L",
    trending: false,
  },
  {
    id: "prod-7",
    storeId: "store-4",
    storeName: "Alpine Wardrobe",
    name: "Wool Overcoat",
    description: "Double-breasted wool overcoat with satin lining.",
    price: 450,
    salePrice: 382,
    image: "/images/prod-7.jpg",
    category: "men",
    season: "winter",
    color: "Charcoal",
    size: "L",
    trending: true,
  },
  {
    id: "prod-8",
    storeId: "store-4",
    storeName: "Alpine Wardrobe",
    name: "Cashmere Turtleneck",
    description: "Ultra-soft cashmere turtleneck in a classic fit.",
    price: 220,
    salePrice: 187,
    image: "/images/prod-8.jpg",
    category: "women",
    season: "winter",
    color: "Ivory",
    size: "S",
    trending: true,
  },
  {
    id: "prod-9",
    storeId: "store-1",
    storeName: "Urban Threads",
    name: "Knit Polo Shirt",
    description: "Fine-gauge knit polo with a modern slim fit.",
    price: 85,
    image: "/images/prod-9.jpg",
    category: "men",
    season: "summer",
    color: "Olive",
    size: "M",
    trending: false,
  },
  {
    id: "prod-10",
    storeId: "store-2",
    storeName: "Sole & Stitched",
    name: "Leather Belt",
    description: "Full-grain leather belt with antique brass buckle.",
    price: 65,
    image: "/images/prod-10.jpg",
    category: "men",
    season: "all",
    color: "Brown",
    size: "One Size",
    trending: false,
  },
  {
    id: "prod-11",
    storeId: "store-3",
    storeName: "Breeze Boutique",
    name: "Raffia Tote Bag",
    description: "Handwoven raffia tote with leather trim.",
    price: 110,
    image: "/images/prod-11.jpg",
    category: "women",
    season: "summer",
    color: "Natural",
    size: "One Size",
    trending: false,
  },
  {
    id: "prod-12",
    storeId: "store-4",
    storeName: "Alpine Wardrobe",
    name: "Puffer Vest",
    description: "Lightweight down-fill puffer vest for layering.",
    price: 165,
    image: "/images/prod-12.jpg",
    category: "women",
    season: "winter",
    color: "Mocha",
    size: "M",
    trending: false,
  },
]

const mockSoldProducts: SoldProduct[] = [
  { id: "sold-1", productId: "prod-1", productName: "Linen Blend Blazer", quantity: 12, baseCost: 60, margin: 72, salePrice: 132, date: "2026-02-15" },
  { id: "sold-2", productId: "prod-3", productName: "Leather Chelsea Boots", quantity: 8, baseCost: 95, margin: 141, salePrice: 236, date: "2026-02-20" },
  { id: "sold-3", productId: "prod-7", productName: "Wool Overcoat", quantity: 5, baseCost: 150, margin: 232, salePrice: 382, date: "2026-03-01" },
]

// --- Zustand Store ---
interface AppState {
  // Auth
  user: User | null
  isAuthenticated: boolean
  signIn: (email: string, password: string) => boolean
  signUp: (name: string, email: string, password: string, role: "user" | "store_owner", storeName?: string) => boolean
  signOut: () => void

  // Navigation
  activeTab: string
  setActiveTab: (tab: string) => void

  // Data
  stores: Store[]
  products: Product[]

  // Filters
  filters: Filters
  setFilters: (filters: Partial<Filters>) => void
  resetFilters: () => void

  // Wishlist
  wishlist: string[]
  toggleWishlist: (productId: string) => void

  // Cart
  cart: CartItem[]
  addToCart: (product: Product) => void
  removeFromCart: (productId: string) => void
  updateCartQuantity: (productId: string, quantity: number) => void

  // Store Owner
  soldProducts: SoldProduct[]
  addSoldProduct: (sold: Omit<SoldProduct, "id">) => void
  addProduct: (product: Omit<Product, "id">) => void
  updateProduct: (productId: string, updates: Partial<Product>) => void
  deleteProduct: (productId: string) => void
}

const defaultFilters: Filters = {
  gender: "all",
  season: "all",
  color: "",
  size: "",
}

export const useAppStore = create<AppState>((set, get) => ({
  // Auth
  user: null,
  isAuthenticated: false,
  signIn: (email: string, _password: string) => {
    // Demo: store owner login
    if (email === "store@demo.com") {
      set({
        user: {
          id: "owner-1",
          name: "Store Owner",
          email,
          role: "store_owner",
          storeId: "store-1",
        },
        isAuthenticated: true,
      })
      return true
    }
    // Demo: regular user login
    set({
      user: {
        id: "user-" + Date.now(),
        name: "Demo User",
        email,
        role: "user",
      },
      isAuthenticated: true,
    })
    return true
  },
  signUp: (name: string, email: string, _password: string, role: "user" | "store_owner", storeName?: string) => {
    const userId = role === "store_owner" ? "owner-" + Date.now() : "user-" + Date.now()
    let storeId: string | undefined
    if (role === "store_owner" && storeName) {
      storeId = "store-" + Date.now()
      const newStore: Store = {
        id: storeId,
        name: storeName,
        ownerId: userId,
        description: "A new store on our platform.",
        image: "/images/store-1.jpg",
        onSale: false,
      }
      set((state) => ({ stores: [...state.stores, newStore] }))
    }
    set({
      user: {
        id: userId,
        name,
        email,
        role,
        storeId,
      },
      isAuthenticated: true,
    })
    return true
  },
  signOut: () => {
    set({ user: null, isAuthenticated: false, activeTab: "home" })
  },

  // Navigation
  activeTab: "home",
  setActiveTab: (tab: string) => set({ activeTab: tab }),

  // Data
  stores: mockStores,
  products: mockProducts,

  // Filters
  filters: { ...defaultFilters },
  setFilters: (filters: Partial<Filters>) =>
    set((state) => ({ filters: { ...state.filters, ...filters } })),
  resetFilters: () => set({ filters: { ...defaultFilters } }),

  // Wishlist
  wishlist: [],
  toggleWishlist: (productId: string) =>
    set((state) => ({
      wishlist: state.wishlist.includes(productId)
        ? state.wishlist.filter((id) => id !== productId)
        : [...state.wishlist, productId],
    })),

  // Cart
  cart: [],
  addToCart: (product: Product) =>
    set((state) => {
      const existing = state.cart.find((item) => item.product.id === product.id)
      if (existing) {
        return {
          cart: state.cart.map((item) =>
            item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        }
      }
      return { cart: [...state.cart, { product, quantity: 1 }] }
    }),
  removeFromCart: (productId: string) =>
    set((state) => ({
      cart: state.cart.filter((item) => item.product.id !== productId),
    })),
  updateCartQuantity: (productId: string, quantity: number) =>
    set((state) => ({
      cart: state.cart.map((item) =>
        item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
      ),
    })),

  // Store Owner
  soldProducts: mockSoldProducts,
  addSoldProduct: (sold: Omit<SoldProduct, "id">) =>
    set((state) => ({
      soldProducts: [...state.soldProducts, { ...sold, id: "sold-" + Date.now() }],
    })),
  addProduct: (product: Omit<Product, "id">) =>
    set((state) => ({
      products: [...state.products, { ...product, id: "prod-" + Date.now() }],
    })),
  updateProduct: (productId: string, updates: Partial<Product>) =>
    set((state) => ({
      products: state.products.map((p) => (p.id === productId ? { ...p, ...updates } : p)),
    })),
  deleteProduct: (productId: string) =>
    set((state) => ({
      products: state.products.filter((p) => p.id !== productId),
    })),
}))
