"use client"

import Image from "next/image"
import { Heart, ShoppingCart } from "lucide-react"
import { useAppStore } from "@/lib/store"
import type { Product } from "@/lib/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface ProductCardProps {
  product: Product
  onViewProduct?: (product: Product) => void
  onRequireAuth?: (reason: string) => void
}

export function ProductCard({ product, onViewProduct, onRequireAuth }: ProductCardProps) {
  const { wishlist, toggleWishlist, addToCart, isAuthenticated } = useAppStore()
  const isWishlisted = wishlist.includes(product.id)

  function handleWishlist(e: React.MouseEvent) {
    e.stopPropagation()
    if (!isAuthenticated) {
      onRequireAuth?.("add items to your wishlist")
      return
    }
    toggleWishlist(product.id)
  }

  function handleAddToCart(e: React.MouseEvent) {
    e.stopPropagation()
    if (!isAuthenticated) {
      onRequireAuth?.("add items to your cart")
      return
    }
    addToCart(product)
  }

  return (
    <div
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg cursor-pointer"
      onClick={() => onViewProduct?.(product)}
    >
      <div className="relative aspect-square overflow-hidden bg-secondary">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {product.salePrice && (
          <Badge className="absolute top-2 left-2 bg-accent text-accent-foreground border-0">
            Sale
          </Badge>
        )}
        <div className="absolute top-2 right-2 flex flex-col gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
          <Button
            variant="secondary"
            size="icon"
            className="size-9 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card shadow-md"
            onClick={handleWishlist}
          >
            <Heart
              className={cn(
                "size-4 transition-colors",
                isWishlisted ? "fill-primary text-primary" : "text-muted-foreground"
              )}
            />
            <span className="sr-only">
              {isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
            </span>
          </Button>
          <Button
            variant="secondary"
            size="icon"
            className="size-9 rounded-full bg-card/90 backdrop-blur-sm hover:bg-card shadow-md"
            onClick={handleAddToCart}
          >
            <ShoppingCart className="size-4 text-muted-foreground" />
            <span className="sr-only">Add to cart</span>
          </Button>
        </div>
      </div>
      <div className="flex flex-col gap-1 p-4">
        <p className="text-xs text-muted-foreground">{product.storeName}</p>
        <h3 className="text-sm font-semibold text-foreground leading-tight line-clamp-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2 mt-1">
          {product.salePrice ? (
            <>
              <span className="text-sm font-bold text-primary">
                ${product.salePrice}
              </span>
              <span className="text-xs text-muted-foreground line-through">
                ${product.price}
              </span>
            </>
          ) : (
            <span className="text-sm font-bold text-foreground">
              ${product.price}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
