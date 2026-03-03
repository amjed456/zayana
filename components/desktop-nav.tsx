"use client"

import { useAppStore } from "@/lib/store"
import { Home, Heart, ShoppingCart, User } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "cart", label: "Cart", icon: ShoppingCart },
  { id: "account", label: "Account", icon: User },
]

export function DesktopNav() {
  const { activeTab, setActiveTab, wishlist, cart, isAuthenticated, user } = useAppStore()

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-primary">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <button
          onClick={() => setActiveTab("home")}
          className="flex items-center gap-2"
        >
          <h1 className="text-2xl font-bold tracking-[0.12em] uppercase text-primary-foreground">
            ZAYANA
          </h1>
        </button>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1" role="navigation" aria-label="Main navigation">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id
            const Icon = tab.icon
            const badgeCount =
              tab.id === "wishlist" ? wishlist.length :
              tab.id === "cart" ? cart.length :
              0

            return (
              <Button
                key={tab.id}
                variant="ghost"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "relative gap-2 px-4 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary-foreground/15 text-primary-foreground"
                    : "text-primary-foreground/70 hover:text-primary-foreground hover:bg-primary-foreground/10"
                )}
                aria-current={isActive ? "page" : undefined}
              >
                <div className="relative">
                  <Icon className="size-4" />
                  {badgeCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 flex size-4 items-center justify-center rounded-full bg-accent text-[10px] font-bold text-accent-foreground">
                      {badgeCount > 9 ? "9+" : badgeCount}
                    </span>
                  )}
                </div>
                {tab.label}
              </Button>
            )
          })}
        </nav>

        {/* User info */}
        <div className="flex items-center gap-3">
          {isAuthenticated && user ? (
            <span className="text-sm text-primary-foreground/80">
              {user.name}
            </span>
          ) : (
            <span className="text-sm text-primary-foreground/60">
              Guest
            </span>
          )}
        </div>
      </div>
    </header>
  )
}
