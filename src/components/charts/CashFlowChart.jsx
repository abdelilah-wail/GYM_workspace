import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import ChartTooltip from "./ChartTooltip"

const axisStyle = { fontSize: 12, fill: "var(--text-3)" }
const chartMargin = { top: 10, right: 8, left: -12, bottom: 0 }
const cursor = { stroke: "var(--border-strong)", strokeWidth: 1 }

export default function CashFlowChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={chartMargin}>
        <defs>
          <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--success)" stopOpacity={0.22} />
            <stop offset="100%" stopColor="var(--success)" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--danger)" stopOpacity={0.2} />
            <stop offset="100%" stopColor="var(--danger)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
        <XAxis
          dataKey="label"
          tick={axisStyle}
          axisLine={false}
          tickLine={false}
          minTickGap={24}
        />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={44} />
        <Tooltip content={<ChartTooltip prefix="$" />} cursor={cursor} />
        <Area
          type="monotone"
          dataKey="income"
          name="Income"
          stroke="var(--success)"
          strokeWidth={2}
          fill="url(#incomeFill)"
          animationDuration={900}
        />
        <Area
          type="monotone"
          dataKey="expense"
          name="Expense"
          stroke="var(--danger)"
          strokeWidth={2}
          fill="url(#expenseFill)"
          animationDuration={900}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
