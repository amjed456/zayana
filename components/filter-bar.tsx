"use client"

import { useAppStore } from "@/lib/store"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { User, Users, Sun, Snowflake, Palette, Ruler, X } from "lucide-react"

const colors = ["", "Beige", "Brown", "Tan", "White", "Cream", "Charcoal", "Ivory", "Olive", "Natural", "Mocha"]
const sizes = ["", "S", "M", "L", "XL", "One Size"]

export function FilterBar() {
  const { filters, setFilters, resetFilters } = useAppStore()
  const hasActiveFilters =
    filters.gender !== "all" ||
    filters.season !== "all" ||
    filters.color !== "" ||
    filters.size !== ""

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-border bg-card px-6 py-4 shadow-sm">
      <span className="text-sm font-semibold text-foreground tracking-wide uppercase mr-2">Filters</span>

      {/* Gender */}
      <Button
        variant={filters.gender === "men" ? "default" : "outline"}
        size="sm"
        onClick={() => setFilters({ gender: filters.gender === "men" ? "all" : "men" })}
        className="gap-1.5"
      >
        <User className="size-3.5" />
        Men
      </Button>
      <Button
        variant={filters.gender === "women" ? "default" : "outline"}
        size="sm"
        onClick={() => setFilters({ gender: filters.gender === "women" ? "all" : "women" })}
        className="gap-1.5"
      >
        <Users className="size-3.5" />
        Women
      </Button>

      <div className="h-6 w-px bg-border" />

      {/* Season */}
      <Button
        variant={filters.season === "summer" ? "default" : "outline"}
        size="sm"
        onClick={() => setFilters({ season: filters.season === "summer" ? "all" : "summer" })}
        className="gap-1.5"
      >
        <Sun className="size-3.5" />
        Summer
      </Button>
      <Button
        variant={filters.season === "winter" ? "default" : "outline"}
        size="sm"
        onClick={() => setFilters({ season: filters.season === "winter" ? "all" : "winter" })}
        className="gap-1.5"
      >
        <Snowflake className="size-3.5" />
        Winter
      </Button>

      <div className="h-6 w-px bg-border" />

      {/* Color */}
      <Select
        value={filters.color}
        onValueChange={(value) => setFilters({ color: value === "all_colors" ? "" : value })}
      >
        <SelectTrigger className="h-8 w-[130px] text-xs">
          <Palette className="mr-1 size-3.5" />
          <SelectValue placeholder="Color" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all_colors">All Colors</SelectItem>
          {colors.filter(Boolean).map((color) => (
            <SelectItem key={color} value={color}>
              {color}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {/* Size */}
      <Select
        value={filters.size}
        onValueChange={(value) => setFilters({ size: value === "all_sizes" ? "" : value })}
      >
        <SelectTrigger className="h-8 w-[110px] text-xs">
          <Ruler className="mr-1 size-3.5" />
          <SelectValue placeholder="Size" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all_sizes">All Sizes</SelectItem>
          {sizes.filter(Boolean).map((size) => (
            <SelectItem key={size} value={size}>
              {size}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      {hasActiveFilters && (
        <>
          <div className="h-6 w-px bg-border" />
          <Button
            variant="ghost"
            size="sm"
            onClick={resetFilters}
            className="text-xs text-muted-foreground hover:text-foreground gap-1"
          >
            <X className="size-3" />
            Clear All
          </Button>
        </>
      )}
    </div>
  )
}
