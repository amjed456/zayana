export type UserRole = "user" | "store_owner"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  storeId?: string
  avatar?: string
}

export interface Store {
  id: string
  name: string
  ownerId: string
  description: string
  image: string
  onSale: boolean
  salePercentage?: number
}

export interface Product {
  id: string
  storeId: string
  storeName: string
  name: string
  description: string
  price: number
  salePrice?: number
  image: string
  category: "men" | "women"
  season: "summer" | "winter" | "all"
  color: string
  size: string
  trending: boolean
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface SoldProduct {
  id: string
  productId: string
  productName: string
  quantity: number
  baseCost: number
  margin: number
  salePrice: number
  date: string
}

export interface Filters {
  gender: "all" | "men" | "women"
  season: "all" | "summer" | "winter"
  color: string
  size: string
}
