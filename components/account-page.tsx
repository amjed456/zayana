"use client"

import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LogOut, User, Mail, Store, Package, TrendingUp, Settings } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import { AuthPage } from "./auth-page"

interface AccountPageProps {
  onNavigateToSales?: () => void
  onNavigateToMyProducts?: () => void
}

export function AccountPage({ onNavigateToSales, onNavigateToMyProducts }: AccountPageProps) {
  const { user, isAuthenticated, signOut, stores } = useAppStore()

  // Not logged in - show auth form
  if (!isAuthenticated || !user) {
    return (
      <div className="py-8 max-w-lg mx-auto">
        <div className="text-center mb-8">
          <div className="flex size-16 items-center justify-center rounded-full bg-secondary mx-auto mb-4">
            <User className="size-7 text-primary" />
          </div>
          <h1 className="text-2xl font-semibold text-foreground mb-2">Welcome to Zayana</h1>
          <p className="text-muted-foreground">
            Sign in or create an account to manage your orders, wishlist, and more.
          </p>
        </div>
        <AuthPage embedded onSuccess={() => {}} />
      </div>
    )
  }

  const userStore = user.storeId ? stores.find((s) => s.id === user.storeId) : null

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-3 mb-8">
        <User className="size-6 text-primary" />
        <h1 className="text-2xl font-semibold text-foreground">My Account</h1>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* User Info Card */}
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <User className="size-7" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-foreground">{user.name}</h2>
                <p className="text-sm text-muted-foreground capitalize">
                  {user.role === "store_owner" ? "Store Owner" : "Shopper"}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Mail className="size-4 text-muted-foreground" />
                <span className="text-sm text-foreground">{user.email}</span>
              </div>
              {userStore && (
                <div className="flex items-center gap-3">
                  <Store className="size-4 text-muted-foreground" />
                  <span className="text-sm text-foreground">{userStore.name}</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Account Actions Card */}
        <Card className="border-border bg-card">
          <CardContent className="p-6">
            <h3 className="font-semibold text-foreground mb-4">Account Settings</h3>
            <div className="space-y-2">
              <Button variant="outline" className="w-full justify-start gap-3">
                <Settings className="size-4" />
                Edit Profile
              </Button>
              <Button 
                variant="outline" 
                className="w-full justify-start gap-3 text-destructive border-destructive/30 hover:bg-destructive/10" 
                onClick={signOut}
              >
                <LogOut className="size-4" />
                Sign Out
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Store Owner Panel */}
        {user.role === "store_owner" && (
          <Card className="border-border bg-card md:col-span-2">
            <CardContent className="p-6">
              <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                <Store className="size-5 text-primary" />
                Store Management
              </h3>
              <Separator className="mb-4" />
              <div className="grid sm:grid-cols-2 gap-4">
                <Button 
                  variant="outline" 
                  className="h-auto py-4 flex-col gap-2" 
                  onClick={onNavigateToMyProducts}
                >
                  <Package className="size-6 text-primary" />
                  <span className="font-medium">My Products</span>
                  <span className="text-xs text-muted-foreground">Manage your product listings</span>
                </Button>
                <Button 
                  variant="outline" 
                  className="h-auto py-4 flex-col gap-2" 
                  onClick={onNavigateToSales}
                >
                  <TrendingUp className="size-6 text-primary" />
                  <span className="font-medium">Sales Dashboard</span>
                  <span className="text-xs text-muted-foreground">Track revenue and profits</span>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  )
}
