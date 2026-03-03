"use client"

import Image from "next/image"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { ShoppingCart, Trash2, Plus, Minus, CreditCard } from "lucide-react"

interface CartPageProps {
  onRequireAuth: () => void
}

export function CartPage({ onRequireAuth }: CartPageProps) {
  const { cart, removeFromCart, updateCartQuantity, isAuthenticated } = useAppStore()

  const subtotal = cart.reduce((sum, item) => {
    const price = item.product.salePrice || item.product.price
    return sum + price * item.quantity
  }, 0)
  const shipping = subtotal > 100 ? 0 : 9.99
  const total = subtotal + shipping

  // Not logged in - prompt to sign in
  if (!isAuthenticated) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <ShoppingCart className="size-9 text-primary" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">Your Shopping Cart</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Sign in to view your cart and complete your purchase.
        </p>
        <Button 
          onClick={onRequireAuth} 
          className="mt-2 bg-primary hover:bg-primary/90 text-primary-foreground"
        >
          Sign In to View Cart
        </Button>
      </div>
    )
  }

  if (cart.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 py-24">
        <div className="flex size-20 items-center justify-center rounded-full bg-secondary">
          <ShoppingCart className="size-9 text-muted-foreground" />
        </div>
        <h2 className="text-2xl font-semibold text-foreground">Your cart is empty</h2>
        <p className="text-muted-foreground text-center max-w-md">
          Add products to your cart and they will appear here.
        </p>
      </div>
    )
  }

  return (
    <div className="py-8">
      <div className="flex items-center gap-3 mb-8">
        <ShoppingCart className="size-6 text-primary" />
        <h1 className="text-2xl font-semibold text-foreground">Shopping Cart</h1>
        <span className="text-muted-foreground">
          ({cart.length} {cart.length === 1 ? "item" : "items"})
        </span>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item) => {
            const price = item.product.salePrice || item.product.price
            return (
              <Card key={item.product.id} className="border-border bg-card">
                <CardContent className="p-5">
                  <div className="flex gap-5">
                    <div className="relative w-28 h-36 rounded-lg overflow-hidden flex-shrink-0 bg-secondary">
                      <Image
                        src={item.product.image}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-muted-foreground mb-1">{item.product.storeName}</p>
                      <h3 className="font-medium text-foreground line-clamp-1 mb-1">
                        {item.product.name}
                      </h3>
                      <p className="text-sm text-muted-foreground capitalize mb-3">
                        {item.product.category} / {item.product.season}
                      </p>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="font-semibold text-primary">${price}</span>
                        {item.product.salePrice && (
                          <span className="text-sm text-muted-foreground line-through">
                            ${item.product.price}
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 rounded-lg border border-border">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8"
                            onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus className="size-4" />
                          </Button>
                          <span className="w-8 text-center font-medium">{item.quantity}</span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="size-8"
                            onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                          >
                            <Plus className="size-4" />
                          </Button>
                        </div>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive hover:text-destructive hover:bg-destructive/10 gap-1.5"
                          onClick={() => removeFromCart(item.product.id)}
                        >
                          <Trash2 className="size-4" />
                          Remove
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="border-border bg-card sticky top-24">
            <CardContent className="p-6">
              <h2 className="text-lg font-semibold text-foreground mb-4">Order Summary</h2>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Shipping</span>
                  <span className="text-foreground">
                    {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-muted-foreground">
                    Free shipping on orders over $100
                  </p>
                )}
                <Separator className="bg-border" />
                <div className="flex justify-between font-semibold">
                  <span className="text-foreground">Total</span>
                  <span className="text-primary">${total.toFixed(2)}</span>
                </div>
              </div>
              <Button className="w-full mt-6 bg-primary hover:bg-primary/90 text-primary-foreground gap-2">
                <CreditCard className="size-4" />
                Proceed to Checkout
              </Button>
              <p className="text-xs text-center text-muted-foreground mt-4">
                Secure checkout powered by Stripe
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
