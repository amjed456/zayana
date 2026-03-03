"use client"

import Image from "next/image"
import { useAppStore } from "@/lib/store"
import type { Product } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Heart, ShoppingCart, MessageCircle } from "lucide-react"
import { cn } from "@/lib/utils"

interface ProductDetailProps {
  product: Product
  onBack: () => void
  onContactStore: (storeId: string) => void
  onRequireAuth?: (reason: string) => void
}

export function ProductDetail({ product, onBack, onContactStore, onRequireAuth }: ProductDetailProps) {
  const { wishlist, toggleWishlist, addToCart, isAuthenticated } = useAppStore()
  const isWishlisted = wishlist.includes(product.id)

  function handleWishlist() {
    if (!isAuthenticated) {
      onRequireAuth?.("add items to your wishlist")
      return
    }
    toggleWishlist(product.id)
  }

  function handleAddToCart() {
    if (!isAuthenticated) {
      onRequireAuth?.("add items to your cart")
      return
    }
    addToCart(product)
  }

  return (
    <div className="flex flex-col gap-6">
      <Button variant="ghost" size="sm" className="w-fit gap-1.5" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back
      </Button>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* Product Image */}
        <div className="relative aspect-square overflow-hidden rounded-xl bg-secondary">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          {product.salePrice && (
            <Badge className="absolute top-4 left-4 bg-accent text-accent-foreground border-0 text-sm px-3 py-1">
              Sale
            </Badge>
          )}
        </div>

        {/* Product Info */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="text-sm text-muted-foreground mb-1">{product.storeName}</p>
            <h1 className="text-3xl font-bold text-foreground">{product.name}</h1>
          </div>
          <div className="flex items-center gap-3">
            {product.salePrice ? (
              <>
                <span className="text-3xl font-bold text-primary">${product.salePrice}</span>
                <span className="text-xl text-muted-foreground line-through">${product.price}</span>
              </>
            ) : (
              <span className="text-3xl font-bold text-foreground">${product.price}</span>
            )}
          </div>
          <p className="text-base leading-relaxed text-muted-foreground">{product.description}</p>

          <div className="flex flex-wrap gap-2">
            <Badge variant="outline" className="text-sm px-3 py-1">{product.category === "men" ? "Men" : "Women"}</Badge>
            <Badge variant="outline" className="text-sm px-3 py-1 capitalize">{product.season}</Badge>
            <Badge variant="outline" className="text-sm px-3 py-1">{product.color}</Badge>
            <Badge variant="outline" className="text-sm px-3 py-1">Size: {product.size}</Badge>
          </div>

          <div className="flex gap-3 pt-4">
            <Button className="flex-1 gap-2 h-12 text-base" onClick={handleAddToCart}>
              <ShoppingCart className="size-5" />
              Add to Cart
            </Button>
            <Button
              variant="outline"
              size="icon"
              className="size-12 shrink-0"
              onClick={handleWishlist}
            >
              <Heart
                className={cn(
                  "size-5",
                  isWishlisted ? "fill-primary text-primary" : "text-muted-foreground"
                )}
              />
              <span className="sr-only">
                {isWishlisted ? "Remove from wishlist" : "Add to wishlist"}
              </span>
            </Button>
          </div>

          <Button
            variant="outline"
            className="gap-2 h-11"
            onClick={() => onContactStore(product.storeId)}
          >
            <MessageCircle className="size-4" />
            Contact Store
          </Button>
        </div>
      </div>
    </div>
  )
}
