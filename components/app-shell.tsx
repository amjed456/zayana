"use client"

import { useState, useEffect, useRef } from "react"
import { useAppStore } from "@/lib/store"
import { IntroAnimation } from "@/components/intro-animation"
import { DesktopNav } from "@/components/desktop-nav"
import { HomePage } from "@/components/home-page"
import { WishlistPage } from "@/components/wishlist-page"
import { CartPage } from "@/components/cart-page"
import { AccountPage } from "@/components/account-page"
import { ProductDetail } from "@/components/product-detail"
import { StoreDetail } from "@/components/store-detail"
import { SalesDashboard } from "@/components/sales-dashboard"
import { ManageProducts } from "@/components/manage-products"
import { AuthPage } from "@/components/auth-page"
import type { Product } from "@/lib/types"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"

type SubView =
  | { type: "none" }
  | { type: "product"; product: Product }
  | { type: "store"; storeId: string }
  | { type: "sales" }
  | { type: "my-products" }

export function AppShell() {
  const { isAuthenticated, activeTab } = useAppStore()
  const [subView, setSubView] = useState<SubView>({ type: "none" })
  const [contactDialogOpen, setContactDialogOpen] = useState(false)
  const [contactStoreId, setContactStoreId] = useState("")
  const [showIntro, setShowIntro] = useState(true)
  const [authDialogOpen, setAuthDialogOpen] = useState(false)
  const [authDialogReason, setAuthDialogReason] = useState("")
  const [pendingAction, setPendingAction] = useState<(() => void) | null>(null)

  const stores = useAppStore((s) => s.stores)

  // Reset subview when tab changes
  const prevTabRef = useRef(activeTab)
  useEffect(() => {
    if (prevTabRef.current !== activeTab) {
      setSubView({ type: "none" })
      prevTabRef.current = activeTab
    }
  }, [activeTab])

  // When user becomes authenticated, execute pending action
  useEffect(() => {
    if (isAuthenticated && pendingAction) {
      setAuthDialogOpen(false)
      pendingAction()
      setPendingAction(null)
    }
  }, [isAuthenticated, pendingAction])

  function requireAuth(reason: string, action: () => void) {
    if (isAuthenticated) {
      action()
    } else {
      setAuthDialogReason(reason)
      setPendingAction(() => action)
      setAuthDialogOpen(true)
    }
  }

  function handleViewProduct(product: Product) {
    setSubView({ type: "product", product })
  }

  function handleViewStore(storeId: string) {
    setSubView({ type: "store", storeId })
  }

  function handleBack() {
    setSubView({ type: "none" })
  }

  function handleContactStore(storeId: string) {
    requireAuth("contact this store", () => {
      setContactStoreId(storeId)
      setContactDialogOpen(true)
    })
  }

  function handleRequireAuth(reason: string) {
    requireAuth(reason, () => {})
  }

  const contactStore = stores.find((s) => s.id === contactStoreId)

  return (
    <>
      {/* Intro Animation */}
      {showIntro && <IntroAnimation onComplete={() => setShowIntro(false)} />}

      <div className="min-h-screen bg-background">
        {/* Desktop Navbar */}
        <DesktopNav />

        {/* Main Content */}
        <main className="mx-auto max-w-7xl px-6 py-8">
          {subView.type === "product" ? (
            <ProductDetail
              product={subView.product}
              onBack={handleBack}
              onContactStore={handleContactStore}
              onRequireAuth={handleRequireAuth}
            />
          ) : subView.type === "store" ? (
            <StoreDetail
              storeId={subView.storeId}
              onBack={handleBack}
              onViewProduct={handleViewProduct}
              onRequireAuth={handleRequireAuth}
            />
          ) : subView.type === "sales" ? (
            <SalesDashboard onBack={handleBack} />
          ) : subView.type === "my-products" ? (
            <ManageProducts onBack={handleBack} />
          ) : (
            <>
              {activeTab === "home" && (
                <HomePage
                  onViewProduct={handleViewProduct}
                  onViewStore={handleViewStore}
                  onRequireAuth={handleRequireAuth}
                />
              )}
              {activeTab === "wishlist" && (
                <WishlistPage 
                  onViewProduct={handleViewProduct} 
                  onRequireAuth={() => handleRequireAuth("view your wishlist")}
                />
              )}
              {activeTab === "cart" && (
                <CartPage 
                  onRequireAuth={() => handleRequireAuth("view your cart")}
                />
              )}
              {activeTab === "account" && (
                <AccountPage
                  onNavigateToSales={() => setSubView({ type: "sales" })}
                  onNavigateToMyProducts={() => setSubView({ type: "my-products" })}
                />
              )}
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="border-t border-border bg-primary py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-6 text-center">
            <h2 className="text-lg font-bold tracking-[0.12em] uppercase text-primary-foreground">ZAYANA</h2>
            <p className="text-sm text-primary-foreground/60">Discover local stores and their finest products.</p>
          </div>
        </footer>
      </div>

      {/* Auth Dialog - pops up when guest tries a protected action */}
      <Dialog open={authDialogOpen} onOpenChange={setAuthDialogOpen}>
        <DialogContent className="max-w-md p-0 overflow-hidden">
          <div className="p-6">
            <DialogHeader className="mb-4">
              <DialogTitle className="text-foreground">Sign in to continue</DialogTitle>
              <DialogDescription>
                You need to sign in to {authDialogReason || "perform this action"}.
              </DialogDescription>
            </DialogHeader>
            <AuthPage
              embedded
              onSuccess={() => {
                setAuthDialogOpen(false)
              }}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Contact Store Dialog */}
      <Dialog open={contactDialogOpen} onOpenChange={setContactDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="text-foreground">Contact {contactStore?.name || "Store"}</DialogTitle>
            <DialogDescription>
              Send a message to inquire about a product.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-3 pt-2">
            <textarea
              className="w-full rounded-lg border border-border bg-card p-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              rows={4}
              placeholder="Hi, I'm interested in one of your products..."
            />
            <Button onClick={() => setContactDialogOpen(false)}>Send Message</Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  )
}
