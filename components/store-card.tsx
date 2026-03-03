"use client"

import Image from "next/image"
import type { Store } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

interface StoreCardProps {
  store: Store
  onClick?: () => void
}

export function StoreCard({ store, onClick }: StoreCardProps) {
  return (
    <div
      className="group flex flex-col overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all hover:shadow-lg cursor-pointer"
      onClick={onClick}
    >
      <div className="relative aspect-video overflow-hidden bg-secondary">
        <Image
          src={store.image}
          alt={store.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {store.onSale && store.salePercentage && (
          <Badge className="absolute top-3 left-3 bg-accent text-accent-foreground border-0">
            {store.salePercentage}% Off
          </Badge>
        )}
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h3 className="text-base font-semibold text-foreground">{store.name}</h3>
        <p className="text-sm text-muted-foreground line-clamp-2">{store.description}</p>
      </div>
    </div>
  )
}
