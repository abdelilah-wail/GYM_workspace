import { useMemo, useState } from "react"
import { motion } from "framer-motion"
import {
  Banknote,
  CreditCard,
  Search,
  ShoppingCart,
  Trash2,
} from "lucide-react"
import {
  Badge,
  Button,
  GlassCard,
  Input,
  QuantitySelector,
  Segmented,
  useToast,
} from "../components/ui"
import ProductCard from "../components/widgets/ProductCard"
import { useProducts } from "../context/ProductsContext"
import { useCart } from "../context/CartContext"
import { useOrders } from "../context/OrdersContext"
import { PRODUCT_CATEGORIES, SETTINGS } from "../lib/mockData"
import { formatMoney } from "../lib/format"
import { receiptPdf } from "../lib/exportPdf"

const gridV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04 } },
}

const CATEGORY_TABS = [
  { value: "all", label: "All" },
  ...PRODUCT_CATEGORIES.map((c) => ({ value: c.id, label: c.name })),
]

const PAYMENT_TABS = [
  { value: "cash", label: "Cash" },
  { value: "card", label: "Card" },
]

export default function POS() {
  const { products, reduceStock } = useProducts()
  const { items, addItem, setQty, clear, count, subtotal } = useCart()
  const { addOrder, stats } = useOrders()
  const { toast } = useToast()

  const [query, setQuery] = useState("")
  const [category, setCategory] = useState("all")
  const [payment, setPayment] = useState("cash")

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return products.filter((p) => {
      const matchCat = category === "all" || p.cat === category
      const matchText = !q || p.name.toLowerCase().includes(q)
      return matchCat && matchText
    })
  }, [products, query, category])

  const total = subtotal

  function handleCheckout() {
    if (!items.length) return
    const order = addOrder({
      items: items.map((it) => ({
        id: it.id,
        name: it.name,
        emoji: it.emoji,
        price: it.price,
        qty: it.qty,
      })),
      subtotal,
      total,
      payment,
    })
    reduceStock(items)
    receiptPdf(order, SETTINGS)
    clear()
    toast({
      title: "Sale complete",
      description: formatMoney(total) + " · receipt downloaded",
      type: "success",
    })
  }

  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow text-text-3">Point of Sale</p>
          <h1 className="display text-2xl font-semibold leading-tight">Sales</h1>
          <p className="mt-1 text-sm text-text-2">
            Ring up products, take payment, and print a receipt.
          </p>
        </div>
        <GlassCard className="px-4 py-2">
          <p className="text-xs text-text-3">Today's revenue</p>
          <p className="text-lg font-semibold tabular text-text">
            {formatMoney(stats.todayRevenue)}
          </p>
        </GlassCard>
      </header>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_360px]">
        <div className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <Input
              icon={Search}
              placeholder="Search products..."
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

          {filtered.length ? (
            <motion.div
              variants={gridV}
              initial="hidden"
              animate="show"
              className="grid grid-cols-2 gap-3 sm:grid-cols-3 2xl:grid-cols-4"
            >
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={addItem} />
              ))}
            </motion.div>
          ) : (
            <GlassCard className="grid min-h-[200px] place-items-center p-10 text-center">
              <p className="text-sm text-text-3">No products match your search.</p>
            </GlassCard>
          )}
        </div>

        <div className="xl:sticky xl:top-4 xl:self-start">
          <GlassCard className="flex max-h-[calc(100vh-7rem)] flex-col p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShoppingCart className="h-5 w-5 text-text-2" />
                <h2 className="text-base font-semibold text-text">Cart</h2>
                {count ? <Badge tone="blue">{count}</Badge> : null}
              </div>
              {items.length ? (
                <Button variant="ghost" size="sm" onClick={clear}>
                  <Trash2 className="h-4 w-4" />
                  Clear
                </Button>
              ) : null}
            </div>

            <div className="mt-4 flex-1 space-y-2 overflow-y-auto">
              {items.length ? (
                items.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center gap-3 rounded-xl surface p-2"
                  >
                    <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-bg-2 text-lg">
                      {it.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium text-text">{it.name}</p>
                      <p className="text-xs text-text-3">{formatMoney(it.price)}</p>
                    </div>
                    <QuantitySelector
                      value={it.qty}
                      min={0}
                      onChange={(q) => setQty(it.id, q)}
                    />
                  </div>
                ))
              ) : (
                <div className="grid h-full min-h-[160px] place-items-center text-center">
                  <p className="text-sm text-text-3">
                    Cart is empty. Tap a product to add it.
                  </p>
                </div>
              )}
            </div>

            <div className="mt-4 space-y-3 border-t border-border pt-4">
              <Segmented
                options={PAYMENT_TABS}
                value={payment}
                onChange={setPayment}
                className="w-full"
              />
              <div className="flex items-center justify-between text-sm">
                <span className="text-text-2">Subtotal</span>
                <span className="tabular text-text">{formatMoney(subtotal)}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-text">Total</span>
                <span className="text-xl font-semibold tabular text-text">
                  {formatMoney(total)}
                </span>
              </div>
              <Button
                size="lg"
                className="w-full"
                disabled={!items.length}
                onClick={handleCheckout}
              >
                {payment === "card" ? (
                  <CreditCard className="h-4 w-4" />
                ) : (
                  <Banknote className="h-4 w-4" />
                )}
                Charge {formatMoney(total)}
              </Button>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  )
}
