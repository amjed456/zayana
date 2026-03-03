"use client"

import { useMemo } from "react"
import Image from "next/image"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Heart, ShoppingCart, Trash2 } from "lucide-react"
import type { Product } from "@/lib/types"

interface WishlistPageProps {
  onViewProduct: (product: Product) => void
  onRequireAuth: () => void
}

export function WishlistPage({ onViewProduct, onRequireAuth }: WishlistPageProps) {
  const { wishlist, products, toggleWishlist, addToCart, isAuthenticated } = useAppStore()

  const wishlistProducts = useMemo(() => {
    return products.filter((p) => wishlist.includes(p.id))
  }, [products, wishlist])

  // Not logged in - prompt to sign in
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <Heart className="size-9 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">Your Wishlist</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Sign in to save your favorite items and access them from any device.
        </p>
        <Button 
          onClick={onRequireAuth} 
          className="mt-2 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Sign In to View Wishlist
        </Button>
      </div>
    )
  }

  if (wishlistProducts.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <Heart className="size-9 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">Your wishlist is empty</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Browse products and click the heart icon to save your favorites here.
        </p>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="flex items-center gap-3 mb-8">
        <Heart className="size-6 text-primary" />
        <h1 className="text-2xl font-semibold text-foreground">My Wishlist</h1>
        <span className="text-muted-foreground">
          ({wishlistProducts.length} {wishlistProducts.length === 1 ? "item" : "items"})
        </span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {wishlistProducts.map((product) => (
          <div
            key={product.id}
            className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div 
              className="relative aspect-[3/4] overflow-hidden cursor-pointer"
              onClick={() => onViewProduct(product)}
            >
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
              />
              {product.salePrice && (
                <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                  Sale
                </div>
              )}
            </div>
            <div className="p-4">
              <p className="text-xs text-muted-foreground mb-1">{product.storeName}</p>
              <h3 
                className="font-medium text-foreground line-clamp-1 mb-2 cursor-pointer hover:text-primary transition-colors"
                onClick={() => onViewProduct(product)}
              >
                {product.name}
              </h3>
              <div className="flex items-center gap-2 mb-4">
                {product.salePrice ? (
                  <>
                    <span className="font-semibold text-primary">${product.salePrice}</span>
                    <span className="text-sm text-muted-foreground line-through">${product.price}</span>
                  </>
                ) : (
                  <span className="font-semibold text-foreground">${product.price}</span>
                )}
              </div>
              <div className="flex gap-2">
                <Button
                  size="sm"
                  className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground gap-1.5"
                  onClick={() => addToCart(product)}
                >
                  <ShoppingCart className="size-4" />
                  Add to Cart
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-destructive/50 text-destructive hover:bg-destructive hover:text-white"
                  onClick={() => toggleWishlist(product.id)}
                >
                  <Trash2 className="size-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
