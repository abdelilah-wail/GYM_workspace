import { motion } from "framer-motion"
import { Plus } from "lucide-react"
import { Badge, Button, GlassCard } from "../ui"
import { formatMoney } from "../../lib/format"

const cardV = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0 },
}

export default function ProductCard({ product, onAdd }) {
  const out = product.stock <= 0
  const low = !out && product.stock <= product.min
  const tone = out ? "red" : low ? "amber" : "green"
  const stockLabel = out ? "Out of stock" : product.stock + " in stock"

  return (
    <motion.div variants={cardV}>
      <GlassCard hover className="flex h-full flex-col p-4">
        <div className="flex items-start justify-between gap-2">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-bg-2 text-2xl">
            {product.emoji}
          </span>
          <Badge tone={tone} dot>
            {stockLabel}
          </Badge>
        </div>
        <p className="mt-3 text-sm font-medium leading-snug text-text">{product.name}</p>
        <p className="text-xs text-text-3">{product.supplier}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-lg font-semibold tabular text-text">
            {formatMoney(product.price)}
          </span>
          <Button
            size="icon-sm"
            variant="primary"
            onClick={() => onAdd?.(product)}
            disabled={out}
            aria-label={"Add " + product.name}
          >
            <Plus className="h-4 w-4" />
          </Button>
        </div>
      </GlassCard>
    </motion.div>
  )
}
