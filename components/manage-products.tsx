"use client"

import { useState, useMemo } from "react"
import Image from "next/image"
import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Plus, Pencil, Trash2, Package } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import type { Product } from "@/lib/types"

interface ManageProductsProps {
  onBack: () => void
}

export function ManageProducts({ onBack }: ManageProductsProps) {
  const { products, user, stores, addProduct, updateProduct, deleteProduct } = useAppStore()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)

  // Form state
  const [formName, setFormName] = useState("")
  const [formDescription, setFormDescription] = useState("")
  const [formPrice, setFormPrice] = useState("")
  const [formSalePrice, setFormSalePrice] = useState("")
  const [formCategory, setFormCategory] = useState<"men" | "women">("men")
  const [formSeason, setFormSeason] = useState<"summer" | "winter" | "all">("all")
  const [formColor, setFormColor] = useState("")
  const [formSize, setFormSize] = useState("")

  const myStore = stores.find((s) => s.id === user?.storeId)

  const myProducts = useMemo(() => {
    if (!user?.storeId) return []
    return products.filter((p) => p.storeId === user.storeId)
  }, [products, user])

  function openAddDialog() {
    setEditingProduct(null)
    setFormName("")
    setFormDescription("")
    setFormPrice("")
    setFormSalePrice("")
    setFormCategory("men")
    setFormSeason("all")
    setFormColor("")
    setFormSize("")
    setDialogOpen(true)
  }

  function openEditDialog(product: Product) {
    setEditingProduct(product)
    setFormName(product.name)
    setFormDescription(product.description)
    setFormPrice(product.price.toString())
    setFormSalePrice(product.salePrice?.toString() || "")
    setFormCategory(product.category)
    setFormSeason(product.season)
    setFormColor(product.color)
    setFormSize(product.size)
    setDialogOpen(true)
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!user?.storeId || !myStore) return

    const productData = {
      name: formName,
      description: formDescription,
      price: parseFloat(formPrice),
      salePrice: formSalePrice ? parseFloat(formSalePrice) : undefined,
      category: formCategory,
      season: formSeason,
      color: formColor,
      size: formSize,
      image: "/images/prod-1.jpg",
      storeId: user.storeId,
      storeName: myStore.name,
      trending: false,
    }

    if (editingProduct) {
      updateProduct(editingProduct.id, productData)
    } else {
      addProduct(productData)
    }
    setDialogOpen(false)
  }

  return (
    <div className="py-8 max-w-5xl mx-auto">
      <Button variant="ghost" size="sm" className="gap-1.5 mb-6" onClick={onBack}>
        <ArrowLeft className="size-4" />
        Back to Account
      </Button>

      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Package className="size-6 text-primary" />
          <h1 className="text-2xl font-semibold text-foreground">My Products</h1>
          <span className="text-muted-foreground">({myProducts.length})</span>
        </div>
        <Button className="gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={openAddDialog}>
          <Plus className="size-4" />
          Add Product
        </Button>
      </div>

      {myProducts.length > 0 ? (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {myProducts.map((product) => (
            <Card key={product.id} className="border-border bg-card overflow-hidden">
              <div className="relative aspect-[4/3] bg-secondary">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {product.salePrice && (
                  <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs font-medium px-2 py-1 rounded">
                    Sale
                  </div>
                )}
              </div>
              <CardContent className="p-4">
                <h3 className="font-medium text-foreground line-clamp-1 mb-1">{product.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-1 mb-2">{product.description}</p>
                <div className="flex items-center gap-2 mb-4">
                  <span className="font-semibold text-primary">${product.price}</span>
                  {product.salePrice && (
                    <span className="text-sm text-muted-foreground">(Sale: ${product.salePrice})</span>
                  )}
                </div>
                <div className="flex gap-2">
                  <Button variant="outline" size="sm" className="flex-1 gap-1.5" onClick={() => openEditDialog(product)}>
                    <Pencil className="size-4" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-destructive/50 text-destructive hover:bg-destructive hover:text-white"
                    onClick={() => deleteProduct(product.id)}
                  >
                    <Trash2 className="size-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="border-border bg-card">
          <CardContent className="flex flex-col items-center justify-center py-16">
            <Package className="size-16 text-muted-foreground mb-4" />
            <h3 className="text-lg font-medium text-foreground mb-2">No products yet</h3>
            <p className="text-muted-foreground text-center mb-6">Add your first product to start selling.</p>
            <Button className="gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground" onClick={openAddDialog}>
              <Plus className="size-4" />
              Add Product
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Add/Edit Product Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editingProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col gap-2">
              <Label>Product Name</Label>
              <Input value={formName} onChange={(e) => setFormName(e.target.value)} placeholder="Product name" required />
            </div>
            <div className="flex flex-col gap-2">
              <Label>Description</Label>
              <Input value={formDescription} onChange={(e) => setFormDescription(e.target.value)} placeholder="Brief description" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Price ($)</Label>
                <Input type="number" step="0.01" value={formPrice} onChange={(e) => setFormPrice(e.target.value)} required />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Sale Price ($)</Label>
                <Input type="number" step="0.01" value={formSalePrice} onChange={(e) => setFormSalePrice(e.target.value)} placeholder="Optional" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Category</Label>
                <Select value={formCategory} onValueChange={(v) => setFormCategory(v as "men" | "women")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="men">Men</SelectItem>
                    <SelectItem value="women">Women</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex flex-col gap-2">
                <Label>Season</Label>
                <Select value={formSeason} onValueChange={(v) => setFormSeason(v as "summer" | "winter" | "all")}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Seasons</SelectItem>
                    <SelectItem value="summer">Summer</SelectItem>
                    <SelectItem value="winter">Winter</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <Label>Color</Label>
                <Input value={formColor} onChange={(e) => setFormColor(e.target.value)} placeholder="e.g. Brown" />
              </div>
              <div className="flex flex-col gap-2">
                <Label>Size</Label>
                <Input value={formSize} onChange={(e) => setFormSize(e.target.value)} placeholder="e.g. M" />
              </div>
            </div>
            <Button type="submit" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              {editingProduct ? "Save Changes" : "Add Product"}
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  )
}
