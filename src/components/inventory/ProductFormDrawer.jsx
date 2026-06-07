import { useEffect, useState } from "react"
import { Button, Drawer, Input, Label, Select } from "../ui"
import { PRODUCT_CATEGORIES } from "../../lib/mockData"

function blankForm() {
  return {
    name: "",
    cat: "supplements",
    emoji: "📦",
    price: "",
    cost: "",
    stock: "",
    min: "",
    supplier: "",
  }
}

export default function ProductFormDrawer({ open, onClose, product, onSubmit }) {
  const [form, setForm] = useState(blankForm)

  useEffect(() => {
    if (!open) return
    if (product) {
      setForm({
        name: product.name || "",
        cat: product.cat || "supplements",
        emoji: product.emoji || "📦",
        price: String(product.price ?? ""),
        cost: String(product.cost ?? ""),
        stock: String(product.stock ?? ""),
        min: String(product.min ?? ""),
        supplier: product.supplier || "",
      })
    } else {
      setForm(blankForm())
    }
  }, [open, product])

  function set(key, value) {
    setForm((prev) => ({ ...prev, [key]: value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const payload = {
      name: form.name.trim(),
      cat: form.cat,
      emoji: form.emoji.trim() || "📦",
      price: Number(form.price) || 0,
      cost: Number(form.cost) || 0,
      stock: Math.max(0, Math.round(Number(form.stock) || 0)),
      min: Math.max(0, Math.round(Number(form.min) || 0)),
      supplier: form.supplier.trim(),
    }
    onSubmit(payload)
  }

  return (
    <Drawer
      open={open}
      onClose={onClose}
      title={product ? "Edit product" : "Add product"}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="p-name">Product name</Label>
          <Input
            id="p-name"
            value={form.name}
            onChange={(e) => set("name", e.target.value)}
            placeholder="Whey Protein 1kg"
            required
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="p-cat">Category</Label>
            <Select
              id="p-cat"
              value={form.cat}
              onChange={(e) => set("cat", e.target.value)}
            >
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </div>
          <div>
            <Label htmlFor="p-emoji">Emoji</Label>
            <Input
              id="p-emoji"
              value={form.emoji}
              onChange={(e) => set("emoji", e.target.value)}
              placeholder="💪"
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="p-price">Price ($)</Label>
            <Input
              id="p-price"
              type="number"
              min="0"
              step="0.01"
              value={form.price}
              onChange={(e) => set("price", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="p-cost">Cost ($)</Label>
            <Input
              id="p-cost"
              type="number"
              min="0"
              step="0.01"
              value={form.cost}
              onChange={(e) => set("cost", e.target.value)}
            />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="p-stock">Stock on hand</Label>
            <Input
              id="p-stock"
              type="number"
              min="0"
              value={form.stock}
              onChange={(e) => set("stock", e.target.value)}
            />
          </div>
          <div>
            <Label htmlFor="p-min">Reorder at (min)</Label>
            <Input
              id="p-min"
              type="number"
              min="0"
              value={form.min}
              onChange={(e) => set("min", e.target.value)}
            />
          </div>
        </div>
        <div>
          <Label htmlFor="p-supplier">Supplier</Label>
          <Input
            id="p-supplier"
            value={form.supplier}
            onChange={(e) => set("supplier", e.target.value)}
            placeholder="NutriCore"
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">{product ? "Save changes" : "Add product"}</Button>
        </div>
      </form>
    </Drawer>
  )
}
