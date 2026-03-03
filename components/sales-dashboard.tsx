"use client"

import { useState, useMemo } from "react"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Plus, TrendingUp, Package, DollarSign, Calendar } from "lucide-react"
import { Separator } from "@/components/ui/separator"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface SalesDashboardProps {
  onBack: () => void
}

export function SalesDashboard({ onBack }: SalesDashboardProps) {
  const { soldProducts, addSoldProduct, products, user } = useAppStore()
  const [addDialogOpen, setAddDialogOpen] = useState(false)

  // Form state
  const [formProductId, setFormProductId] = useState("")
  const [formQuantity, setFormQuantity] = useState("")
  const [formBaseCost, setFormBaseCost] = useState("")
  const [formMargin, setFormMargin] = useState("")

  const myProducts = useMemo(() => {
    if (!user?.storeId) return []
    return products.filter((p) => p.storeId === user.storeId)
  }, [products, user])

  const totalSold = soldProducts.reduce((sum, s) => sum + s.quantity, 0)
  const totalRevenue = soldProducts.reduce((sum, s) => sum + s.salePrice * s.quantity, 0)
  const totalProfit = soldProducts.reduce((sum, s) => sum + s.margin * s.quantity, 0)

  function handleAddSoldProduct(e: React.FormEvent) {
    e.preventDefault()
    const product = myProducts.find((p) => p.id === formProductId)
    if (!product) return
    const baseCost = parseFloat(formBaseCost)
    const margin = parseFloat(formMargin)
    if (isNaN(baseCost) || isNaN(margin)) return

    addSoldProduct({
      productId: product.id,
      productName: product.name,
      quantity: parseInt(formQuantity) || 1,
      baseCost,
      margin,
      salePrice: baseCost + margin,
      date: new Date().toISOString().split("T")[0],
    })
    setAddDialogOpen(false)
    setFormProductId("")
    setFormQuantity("")
    setFormBaseCost("")
    setFormMargin("")
  }

  return (
    <div className="py-8 max-w-5xl mx-auto">
      <Button variant="ghost" size="sm" className="gap-1.5 mb-6" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back to Account
      </Button>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <TrendingUp className="size-6 text-primary" />
          <h1 className="text-2xl font-semibold text-foreground">Sales Dashboard</h1>
        </div>
        <Button className="gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={() => setAddDialogOpen(true)}>
          <Plus className="size-4" />
          Record Sale
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid sm:grid-cols-3 gap-6 mb-8">
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-full bg-secondary">
              <Package className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Items Sold</p>
              <p className="text-2xl font-bold text-foreground">{totalSold}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-full bg-secondary">
              <DollarSign className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <p className="text-2xl font-bold text-foreground">${totalRevenue.toFixed(0)}</p>
            </div>
          </CardContent>
        </Card>
        <Card className="border-border bg-card">
          <CardContent className="p-6 flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-full bg-secondary">
              <TrendingUp className="size-6 text-primary" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Profit</p>
              <p className="text-2xl font-bold text-foreground">${totalProfit.toFixed(0)}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sold Products Table */}
      <Card className="border-border bg-card">
        <CardContent className="p-6">
          <h2 className="text-lg font-semibold text-foreground mb-4">Recent Sales</h2>
          
          {soldProducts.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-sm font-medium text-muted-foreground">Product</th>
                    <th className="text-center py-3 px-2 text-sm font-medium text-muted-foreground">Qty</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Base Cost</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Margin</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Sale Price</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Revenue</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Profit</th>
                    <th className="text-right py-3 px-2 text-sm font-medium text-muted-foreground">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {soldProducts.map((sold) => (
                    <tr key={sold.id} className="border-b border-border/50 hover:bg-secondary/30 transition-colors">
                      <td className="py-3 px-2 text-sm font-medium text-foreground">{sold.productName}</td>
                      <td className="py-3 px-2 text-sm text-center text-foreground">{sold.quantity}</td>
                      <td className="py-3 px-2 text-sm text-right text-muted-foreground">${sold.baseCost}</td>
                      <td className="py-3 px-2 text-sm text-right text-muted-foreground">${sold.margin}</td>
                      <td className="py-3 px-2 text-sm text-right text-foreground">${sold.salePrice}</td>
                      <td className="py-3 px-2 text-sm text-right font-medium text-foreground">${(sold.salePrice * sold.quantity).toFixed(0)}</td>
                      <td className="py-3 px-2 text-sm text-right font-medium text-primary">${(sold.margin * sold.quantity).toFixed(0)}</td>
                      <td className="py-3 px-2 text-sm text-right text-muted-foreground">{sold.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <Calendar className="size-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No sales recorded yet.</p>
              <p className="text-sm text-muted-foreground">Click "Record Sale" to add your first sale.</p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Add Sale Dialog */}
      <Dialog open={addDialogOpen} onOpenChange={setAddDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record a Sale</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleAddSoldProduct} className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-2">
              <Label>Product</Label>
              <select
                className="w-full rounded-lg border border-border bg-background p-2.5 text-sm text-foreground"
                value={formProductId}
                onChange={(e) => setFormProductId(e.target.value)}
              >
                <option value="">Select a product</option>
                {myProducts.map((p) => (
                  <option key={p.id} value={p.id}>{p.name}</option>
                ))}
              </select>
            </div>
            <div className="flex flex-col gap-2">
              <Label>Quantity</Label>
              <Input type="number" min="1" value={formQuantity} onChange={(e) => setFormQuantity(e.target.value)} placeholder="1" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Base Cost ($)</Label>
                <Input type="number" step="0.01" value={formBaseCost} onChange={(e) => setFormBaseCost(e.target.value)} placeholder="0.00" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Your Margin ($)</Label>
                <Input type="number" step="0.01" value={formMargin} onChange={(e) => setFormMargin(e.target.value)} placeholder="0.00" />
              </div>
            </div>
            {formBaseCost && formMargin && (
              <div className="p-3 rounded-lg bg-secondary">
                <p className="text-sm text-muted-foreground">
                  Sale Price: <strong className="text-foreground">${(parseFloat(formBaseCost || "0") + parseFloat(formMargin || "0")).toFixed(2)}</strong>
                </p>
              </div>
            )}
            <Button type="submit" disabled={!formProductId} className="bg-primary hover:bg-primary/90 text-primary-foreground">
              Record Sale
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
