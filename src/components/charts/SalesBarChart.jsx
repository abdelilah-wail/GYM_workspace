import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import ChartTooltip from "./ChartTooltip"

const axisStyle = { fontSize: 12, fill: "var(--text-3)" }
const chartMargin = { top: 10, right: 8, left: -16, bottom: 0 }
const cursor = { fill: "var(--bg-2)" }
const barRadius = [8, 8, 0, 0]

export default function SalesBarChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data} margin={chartMargin}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="label" tick={axisStyle} axisLine={false} tickLine={false} interval={0} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={32} allowDecimals={false} />
        <Tooltip content={<ChartTooltip />} cursor={cursor} />
        <Bar dataKey="value" radius={barRadius} animationDuration={800} maxBarSize={48}>
          {data.map((entry) => (
            <Cell key={entry.label} fill={entry.color || "var(--accent)"} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}
