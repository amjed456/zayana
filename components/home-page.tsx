"use client"

import { useMemo, useState } from "react"
import { useAppStore } from "@/lib/store"
import { FilterBar } from "@/components/filter-bar"
import { HeroCarousel } from "@/components/hero-carousel"
import { ProductCard } from "@/components/product-card"
import { StoreCard } from "@/components/store-card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Search } from "lucide-react"
import { Input } from "@/components/ui/input"
import type { Product } from "@/lib/types"

interface HomePageProps {
  onViewProduct: (product: Product) => void
  onViewStore: (storeId: string) => void
  onRequireAuth?: (reason: string) => void
}

export function HomePage({ onViewProduct, onViewStore, onRequireAuth }: HomePageProps) {
  const { products, stores, filters } = useAppStore()
  const [searchQuery, setSearchQuery] = useState("")

  const trendingProducts = useMemo(() => {
    return products
      .filter((p) => p.trending)
      .filter((p) => {
        if (filters.gender !== "all" && p.category !== filters.gender) return false
        if (filters.season !== "all" && p.season !== filters.season && p.season !== "all") return false
        if (filters.color && p.color !== filters.color) return false
        if (filters.size && p.size !== filters.size) return false
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery.toLowerCase()) && !p.storeName.toLowerCase().includes(searchQuery.toLowerCase())) return false
        return true
      })
  }, [products, filters, searchQuery])

  const storesOnSale = useMemo(() => {
    return stores.filter((s) => s.onSale)
  }, [stores])

  return (
    <div className="flex flex-col gap-10">
      {/* Search Bar */}
      <div className="relative max-w-xl mx-auto w-full">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-muted-foreground" />
        <Input
          placeholder="Search products, stores..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-12 py-3 text-base bg-card border-border rounded-xl h-12"
        />
      </div>

      {/* Filters */}
      <FilterBar />

      {/* Hero Carousel */}
      <HeroCarousel />

      {/* Trendy Products */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground tracking-tight text-balance">Trending Now</h2>
            <p className="text-sm text-muted-foreground mt-1">The most popular picks from our stores</p>
          </div>
        </div>
        {trendingProducts.length > 0 ? (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {trendingProducts.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="pl-4 basis-[50%] sm:basis-[40%] md:basis-[33.333%] lg:basis-[25%] xl:basis-[20%]"
                >
                  <ProductCard
                    product={product}
                    onViewProduct={onViewProduct}
                    onRequireAuth={onRequireAuth}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 md:-left-12" />
            <CarouselNext className="-right-4 md:-right-12" />
          </Carousel>
        ) : (
          <div className="flex items-center justify-center rounded-xl border border-border bg-card py-16">
            <p className="text-muted-foreground">No trending products match your filters.</p>
          </div>
        )}
      </section>

      {/* Stores On Sale */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-foreground tracking-tight text-balance">Stores On Sale</h2>
            <p className="text-sm text-muted-foreground mt-1">Great deals from your favorite local boutiques</p>
          </div>
        </div>
        {storesOnSale.length > 0 ? (
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {storesOnSale.map((store) => (
                <CarouselItem
                  key={store.id}
                  className="pl-4 basis-[85%] sm:basis-[50%] md:basis-[40%] lg:basis-[33.333%]"
                >
                  <StoreCard store={store} onClick={() => onViewStore(store.id)} />
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="-left-4 md:-left-12" />
            <CarouselNext className="-right-4 md:-right-12" />
          </Carousel>
        ) : (
          <div className="flex items-center justify-center rounded-xl border border-border bg-card py-16">
            <p className="text-muted-foreground">No stores on sale right now.</p>
          </div>
        )}
      </section>
    </div>
  )
}
