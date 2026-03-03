"use client"

import { useState, useEffect, useCallback } from "react"
import { cn } from "@/lib/utils"

interface IntroAnimationProps {
  onComplete: () => void
}

export function IntroAnimation({ onComplete }: IntroAnimationProps) {
  const [phase, setPhase] = useState<"wardrobe" | "reveal" | "fly" | "done">("wardrobe")

  const startSequence = useCallback(() => {
    // Phase 1: wardrobe doors open (1s)
    setTimeout(() => setPhase("reveal"), 100)
    // Phase 2: "zayana" revealed (after doors open)
    setTimeout(() => setPhase("fly"), 2200)
    // Phase 3: fly to nav and fade out
    setTimeout(() => {
      setPhase("done")
      onComplete()
    }, 3400)
  }, [onComplete])

  useEffect(() => {
    startSequence()
  }, [startSequence])

  if (phase === "done") return null

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] flex items-center justify-center",
        phase === "fly" && "pointer-events-none"
      )}
      style={{
        background: "#20321E",
        animation: phase === "fly" ? "fade-out 1s ease-in forwards" : undefined,
        animationDelay: phase === "fly" ? "0.2s" : undefined,
      }}
    >
      {/* Wardrobe doors */}
      <div className="absolute inset-0 flex">
        {/* Left door */}
        <div
          className={cn(
            "relative flex-1 flex items-center justify-end",
            "transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            phase !== "wardrobe" && "-translate-x-full"
          )}
          style={{ background: "#1a2a18" }}
        >
          {/* Door panel design */}
          <div className="absolute inset-4 border border-[#B8A068]/20 rounded-lg" />
          <div className="absolute inset-8 border border-[#B8A068]/10 rounded-md" />
          {/* Door handle */}
          <div className="relative z-10 mr-6">
            <div className="h-16 w-2 rounded-full bg-[#B8A068]/60" />
          </div>
        </div>
        {/* Right door */}
        <div
          className={cn(
            "relative flex-1 flex items-center justify-start",
            "transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
            phase !== "wardrobe" && "translate-x-full"
          )}
          style={{ background: "#1a2a18" }}
        >
          <div className="absolute inset-4 border border-[#B8A068]/20 rounded-lg" />
          <div className="absolute inset-8 border border-[#B8A068]/10 rounded-md" />
          {/* Door handle */}
          <div className="relative z-10 ml-6">
            <div className="h-16 w-2 rounded-full bg-[#B8A068]/60" />
          </div>
        </div>
      </div>

      {/* Zayana text - revealed behind doors */}
      <div
        className={cn(
          "relative z-10 flex flex-col items-center gap-3",
          "transition-all duration-700 ease-out"
        )}
        style={{
          opacity: phase === "wardrobe" ? 0 : 1,
          transform:
            phase === "wardrobe"
              ? "scale(0.6)"
              : phase === "reveal"
                ? "scale(1) translateY(0)"
                : "scale(0.35) translateY(-70vh)",
          transition: phase === "fly"
            ? "transform 1s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s ease"
            : "transform 0.8s cubic-bezier(0.34, 1.56, 0.64, 1), opacity 0.6s ease",
        }}
      >
        <h1
          className="text-7xl font-bold tracking-[0.15em] uppercase"
          style={{ color: "#DDD8CA", fontFamily: "var(--font-sans)" }}
        >
          ZAYANA
        </h1>
        <div className="flex items-center gap-4">
          <div className="h-px w-16 bg-[#B8A068]/60" />
          <p
            className="text-sm tracking-[0.3em] uppercase"
            style={{ color: "#B8A068" }}
          >
            Discover Local Stores
          </p>
          <div className="h-px w-16 bg-[#B8A068]/60" />
        </div>
      </div>
    </div>
  )
}
