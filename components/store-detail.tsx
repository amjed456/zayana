"use client"

import { useMemo, useState } from "react"
import Image from "next/image"
import { useAppStore } from "@/lib/store"
import { FilterBar } from "@/components/filter-bar"
import { ProductCard } from "@/components/product-card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, MessageCircle } from "lucide-react"
import type { Product } from "@/lib/types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface StoreDetailProps {
  storeId: string
  onBack: () => void
  onViewProduct: (product: Product) => void
  onRequireAuth?: (reason: string) => void
}

export function StoreDetail({ storeId, onBack, onViewProduct, onRequireAuth }: StoreDetailProps) {
  const { stores, products, filters, isAuthenticated } = useAppStore()
  const [contactOpen, setContactOpen] = useState(false)
  const store = stores.find((s) => s.id === storeId)

  const storeProducts = useMemo(() => {
    return products
      .filter((p) => p.storeId === storeId)
      .filter((p) => {
        if (filters.gender !== "all" && p.category !== filters.gender) return false
        if (filters.season !== "all" && p.season !== filters.season && p.season !== "all") return false
        if (filters.color && p.color !== filters.color) return false
        if (filters.size && p.size !== filters.size) return false
        return true
      })
  }, [products, storeId, filters])

  function handleContact() {
    if (!isAuthenticated) {
      onRequireAuth?.("contact this store")
      return
    }
    setContactOpen(true)
  }

  if (!store) {
    return (
      <div className="flex flex-col gap-4">
        <Button variant="ghost" size="sm" className="w-fit gap-1.5" onClick={onBack}>
          <ArrowLeft className="size-4" />
          Back
        </Button>
        <p className="text-muted-foreground">Store not found.</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-8">
      <Button variant="ghost" size="sm" className="w-fit gap-1.5" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back
      </Button>

      {/* Store Header */}
      <div className="relative aspect-[3/1] overflow-hidden rounded-2xl bg-secondary">
        <Image
          src={store.image}
          alt={store.name}
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(32,50,30,0.7) 0%, transparent 60%)" }} />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <h1 className="text-3xl font-bold" style={{ color: "#DDD8CA" }}>{store.name}</h1>
          {store.onSale && store.salePercentage && (
            <Badge className="mt-2 bg-accent text-accent-foreground border-0 text-sm px-3 py-1">
              {store.salePercentage}% Off Sale
            </Badge>
          )}
        </div>
      </div>

      <div className="flex items-start justify-between gap-6">
        <p className="text-base text-muted-foreground max-w-2xl">{store.description}</p>
        <Button variant="outline" className="gap-2 shrink-0" onClick={handleContact}>
          <MessageCircle className="size-4" />
          Contact Store
        </Button>
      </div>

      <FilterBar />

      <section>
        <h2 className="mb-5 text-2xl font-bold text-foreground">Products</h2>
        {storeProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {storeProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onViewProduct={onViewProduct}
                onRequireAuth={onRequireAuth}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center rounded-xl border border-border bg-card py-16">
            <p className="text-muted-foreground">No products match your filters.</p>
          </div>
        )}
      </section>

      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-foreground">Contact {store.name}</DialogTitle>
            <DialogDescription>Send a message to this store about their products.</DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 pt-2">
            <textarea
              className="w-full rounded-lg border border-border bg-card p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              rows={4}
              placeholder="Write your message here..."
            />
            <Button onClick={() => setContactOpen(false)}>Send Message</Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
