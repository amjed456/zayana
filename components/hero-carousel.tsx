"use client"

import { useEffect, useState, useCallback } from "react"
import Image from "next/image"
import { cn } from "@/lib/utils"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const heroSlides = [
  {
    image: "/images/hero-1.jpg",
    title: "New Season Arrivals",
    subtitle: "Discover the latest collections from local stores",
  },
  {
    image: "/images/hero-2.jpg",
    title: "Curated For You",
    subtitle: "Premium products from artisan boutiques",
  },
  {
    image: "/images/hero-3.jpg",
    title: "Exclusive Deals",
    subtitle: "Up to 30% off at select stores",
  },
]

export function HeroCarousel() {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length)
  }, [])

  const prevSlide = useCallback(() => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length)
  }, [])

  useEffect(() => {
    const interval = setInterval(nextSlide, 4000)
    return () => clearInterval(interval)
  }, [nextSlide])

  return (
    <div className="relative w-full overflow-hidden rounded-2xl">
      <div className="relative aspect-[3/1]">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={cn(
              "absolute inset-0 transition-opacity duration-700",
              index === currentSlide ? "opacity-100" : "opacity-0"
            )}
          >
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              className="object-cover"
              priority={index === 0}
              sizes="100vw"
            />
            <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(32,50,30,0.7) 0%, rgba(32,50,30,0.2) 50%, transparent 100%)" }} />
            <div className="absolute inset-0 flex flex-col items-start justify-end p-8 lg:p-12">
              <h2 className="text-3xl lg:text-5xl font-bold tracking-tight text-balance" style={{ color: "#DDD8CA" }}>
                {slide.title}
              </h2>
              <p className="mt-2 text-base lg:text-lg max-w-lg" style={{ color: "rgba(221,216,202,0.85)" }}>
                {slide.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      <Button
        variant="ghost"
        size="icon"
        className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-card/60 backdrop-blur-md border border-white/20 shadow-lg hover:bg-card/80 size-11"
        onClick={prevSlide}
        aria-label="Previous slide"
      >
        <ChevronLeft className="size-6 text-foreground" />
      </Button>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-card/60 backdrop-blur-md border border-white/20 shadow-lg hover:bg-card/80 size-11"
        onClick={nextSlide}
        aria-label="Next slide"
      >
        <ChevronRight className="size-6 text-foreground" />
      </Button>

      {/* Dots */}
      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
        {heroSlides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={cn(
              "h-2 rounded-full transition-all duration-300",
              index === currentSlide
                ? "w-8 bg-accent"
                : "w-2 bg-card/50 hover:bg-card/70"
            )}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
