import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  AlertTriangle,
  Boxes,
  DollarSign,
  Package,
  PackagePlus,
  Pencil,
  Plus,
  Search,
  Trash2,
  TrendingDown,
} from "lucide-react"
import {
  Badge,
  Button,
  GlassCard,
  Input,
  Modal,
  Segmented,
  Table,
  Td,
  Th,
  Tr,
  useToast,
} from "../components/ui"
import DonutChart from "../components/charts/DonutChart"
import ProductFormDrawer from "../components/inventory/ProductFormDrawer"
import { useProducts } from "../context/ProductsContext"
import { useLocalStorage } from "../hooks/useLocalStorage"
import { PRODUCT_CATEGORIES } from "../lib/mockData"
import { formatDate, formatMoney, formatNumber } from "../lib/format"
import { inventoryStats, lowStockItems, stockByCategory } from "../lib/analytics"

const CATEGORY_TABS = [
  { value: "all", label: "All" },
  ...PRODUCT_CATEGORIES.map((c) => ({ value: c.id, label: c.name })),
]

const summaryV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
}
const chipV = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0 },
}

function categoryName(id) {
  const c = PRODUCT_CATEGORIES.find((x) => x.id === id)
  return c ? c.name : id
}

export default function Inventory() {
  const { products, addProduct, updateProduct, removeProduct } = useProducts()
  const [purchases, setPurchases] = useLocalStorage("purchases", [])
  const { toast } = useToast()

  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [restocking, setRestocking] = useState(null)
  const [restockQty, setRestockQty] = useState("12")
  const [deleting, setDeleting] = useState(null)

  const stats = useMemo(() => inventoryStats(products), [products])
  const byCategory = useMemo(
    () => stockByCategory(products, PRODUCT_CATEGORIES),
    [products],
  )
  const lowItems = useMemo(() => lowStockItems(products), [products])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const matchCat = category === "all" || p.cat === category
      const matchText =
        !q ||
        p.name.toLowerCase().includes(q) ||
        (p.supplier || "").toLowerCase().includes(q)
      return matchCat && matchText
    })
  }, [products, query, category])

  const summary = [
    { icon: Package, label: "Products", value: formatNumber(stats.skuCount), tone: "text-text" },
    { icon: Boxes, label: "Units in stock", value: formatNumber(stats.totalUnits), tone: "text-text" },
    { icon: DollarSign, label: "Inventory value", value: formatMoney(stats.inventoryValue), tone: "text-text" },
    { icon: TrendingDown, label: "Low stock", value: formatNumber(stats.lowCount), tone: "text-[color:var(--warning)]" },
    { icon: AlertTriangle, label: "Out of stock", value: formatNumber(stats.outCount), tone: "text-[color:var(--danger)]" },
  ]

  function openAdd() {
    setEditing(null)
    setFormOpen(true)
  }
  function openEdit(product) {
    setEditing(product)
    setFormOpen(true)
  }
  function handleSubmit(payload) {
    if (editing) {
      updateProduct(editing.id, payload)
      toast({ title: "Product updated", description: payload.name, type: "success" })
    } else {
      addProduct(payload)
      toast({ title: "Product added", description: payload.name, type: "success" })
    }
    setFormOpen(false)
    setEditing(null)
  }

  function openRestock(product) {
    setRestocking(product)
    const suggested = Math.max(1, (product.min || 0) * 2 - product.stock)
    setRestockQty(String(suggested || 12))
  }
  function confirmRestock() {
    const product = restocking
    const qty = Math.max(1, Math.round(Number(restockQty) || 0))
    updateProduct(product.id, { stock: product.stock + qty })
    const record = {
      id: "pur" + Date.now(),
      productId: product.id,
      name: product.name,
      emoji: product.emoji,
      qty,
      cost: product.cost || 0,
      total: (product.cost || 0) * qty,
      supplier: product.supplier || "",
      date: new Date().toISOString(),
    }
    setPurchases((prev) => [record, ...prev].slice(0, 50))
    toast({ title: "Restocked", description: qty + " × " + product.name, type: "success" })
    setRestocking(null)
  }

  function confirmDelete() {
    removeProduct(deleting.id)
    toast({ title: "Product removed", description: deleting.name, type: "danger" })
    setDeleting(null)
  }

  function stockTone(p) {
    if (p.stock <= 0) return "red"
    if (p.stock <= p.min) return "amber"
    return "green"
  }
  function stockLabel(p) {
    if (p.stock <= 0) return "Out"
    if (p.stock <= p.min) return "Low"
    return "OK"
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Inventory</p>
          <h1 className="display text-2xl font-semibold leading-tight">Stock</h1>
          <p className="mt-1 text-sm text-text-2">
            Track stock levels, suppliers, and restocking.
          </p>
        </div>
        <Button onClick={openAdd}>
          <Plus className="h-4 w-4" />
          Add product
        </Button>
      </header>

      <motion.div
        variants={summaryV}
        initial="hidden"
        animate="show"
        className="grid grid-cols-2 gap-3 lg:grid-cols-5"
      >
        {summary.map((s) => {
          const Icon = s.icon
          return (
            <motion.div key={s.label} variants={chipV}>
              <GlassCard className="p-4">
                <span className="grid h-9 w-9 place-items-center rounded-xl bg-bg-2 text-text-2">
                  <Icon className="h-4 w-4" />
                </span>
                <p className={"mt-3 text-xl font-semibold tabular " + s.tone}>
                  {s.value}
                </p>
                <p className="text-sm text-text-2">{s.label}</p>
              </GlassCard>
            </motion.div>
          )
        })}
      </motion.div>

      {lowItems.length ? (
        <GlassCard className="p-5">
          <div className="mb-3 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-[color:var(--warning)]" />
            <p className="text-sm font-semibold text-text">
              {lowItems.length} item{lowItems.length > 1 ? "s" : ""} need restocking
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {lowItems.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => openRestock(p)}
                className="inline-flex items-center gap-2 rounded-xl surface px-3 py-1.5 text-sm transition hover:border-border-strong"
              >
                <span>{p.emoji}</span>
                <span className="font-medium text-text">{p.name}</span>
                <Badge tone={p.stock <= 0 ? "red" : "amber"}>{p.stock} left</Badge>
              </button>
            ))}
          </div>
        </GlassCard>
      ) : null}

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_340px]">
        <GlassCard className="p-0">
          <div className="flex flex-col gap-3 border-b border-border p-4 sm:flex-row sm:items-center sm:justify-between">
            <Input
              icon={Search}
              placeholder="Search products or suppliers..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="sm:max-w-xs"
            />
            <Segmented
              options={CATEGORY_TABS}
              value={category}
              onChange={setCategory}
            />
          </div>
          <Table>
            <thead>
              <Tr>
                <Th>Product</Th>
                <Th>Supplier</Th>
                <Th className="text-right">Stock</Th>
                <Th className="text-right">Cost</Th>
                <Th className="text-right">Value</Th>
                <Th className="text-right">Actions</Th>
              </Tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <Tr key={p.id}>
                  <Td>
                    <div className="flex items-center gap-3">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-bg-2 text-lg">
                        {p.emoji}
                      </span>
                      <div>
                        <p className="font-medium text-text">{p.name}</p>
                        <p className="text-xs text-text-3">{categoryName(p.cat)}</p>
                      </div>
                    </div>
                  </Td>
                  <Td className="text-text-2">{p.supplier || "—"}</Td>
                  <Td className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Badge tone={stockTone(p)}>{stockLabel(p)}</Badge>
                      <span className="tabular text-text">{p.stock}</span>
                    </div>
                    <p className="text-xs text-text-3">min {p.min}</p>
                  </Td>
                  <Td className="text-right tabular text-text-2">{formatMoney(p.cost)}</Td>
                  <Td className="text-right tabular text-text">
                    {formatMoney(p.stock * (p.cost || 0))}
                  </Td>
                  <Td className="text-right">
                    <div className="flex items-center justify-end gap-1">
                      <Button
                        size="icon-sm"
                        variant="soft"
                        onClick={() => openRestock(p)}
                        aria-label="Restock"
                      >
                        <PackagePlus className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => openEdit(p)}
                        aria-label="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        size="icon-sm"
                        variant="ghost"
                        onClick={() => setDeleting(p)}
                        aria-label="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </Td>
                </Tr>
              ))}
            </tbody>
          </Table>
          {!filtered.length ? (
            <p className="p-10 text-center text-sm text-text-3">No products found.</p>
          ) : null}
        </GlassCard>

        <div className="space-y-4">
          <GlassCard className="p-5">
            <p className="text-sm font-semibold text-text">Stock value by category</p>
            <p className="mb-2 text-xs text-text-3">At cost</p>
            {byCategory.length ? (
              <DonutChart data={byCategory} prefix="$" />
            ) : (
              <p className="py-10 text-center text-sm text-text-3">No stock on hand.</p>
            )}
          </GlassCard>

          <GlassCard className="p-5">
            <p className="mb-3 text-sm font-semibold text-text">Recent purchases</p>
            {purchases.length ? (
              <div className="space-y-3">
                {purchases.slice(0, 6).map((pur) => (
                  <div key={pur.id} className="flex items-center gap-3">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-bg-2 text-base">
                      {pur.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-text">{pur.name}</p>
                      <p className="text-xs text-text-3">
                        {pur.qty} units · {formatDate(pur.date)}
                      </p>
                    </div>
                    <span className="tabular text-sm text-text-2">
                      {formatMoney(pur.total)}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-text-3">
                No purchases yet. Restock an item to log it here.
              </p>
            )}
          </GlassCard>
        </div>
      </div>

      <ProductFormDrawer
        open={formOpen}
        onClose={() => {
          setFormOpen(false)
          setEditing(null)
        }}
        product={editing}
        onSubmit={handleSubmit}
      />

      <Modal
        open={Boolean(restocking)}
        onClose={() => setRestocking(null)}
        title={restocking ? "Restock " + restocking.name : "Restock"}
        footer={
          <>
            <Button variant="ghost" onClick={() => setRestocking(null)}>
              Cancel
            </Button>
            <Button onClick={confirmRestock}>
              <PackagePlus className="h-4 w-4" />
              Add stock
            </Button>
          </>
        }
      >
        {restocking ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-2">Current stock</span>
              <span className="tabular text-text">{restocking.stock} units</span>
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-medium text-text-2">
                Units to add
              </label>
              <Input
                type="number"
                min="1"
                value={restockQty}
                onChange={(e) => setRestockQty(e.target.value)}
              />
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-text-2">Estimated cost</span>
              <span className="tabular text-text">
                {formatMoney((restocking.cost || 0) * (Number(restockQty) || 0))}
              </span>
            </div>
          </div>
        ) : null}
      </Modal>

      <Modal
        open={Boolean(deleting)}
        onClose={() => setDeleting(null)}
        title="Remove product"
        footer={
          <>
            <Button variant="ghost" onClick={() => setDeleting(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={confirmDelete}>
              Remove
            </Button>
          </>
        }
      >
        <p className="text-sm text-text-2">
          Remove{" "}
          <span className="font-medium text-text">{deleting ? deleting.name : ""}</span>{" "}
          from inventory? This cannot be undone.
        </p>
      </Modal>
    </div>
  )
}
