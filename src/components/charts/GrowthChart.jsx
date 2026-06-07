import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts"
import ChartTooltip from "./ChartTooltip"

const axisStyle = { fontSize: 12, fill: "var(--text-3)" }
const chartMargin = { top: 10, right: 8, left: -16, bottom: 0 }
const cursor = { stroke: "var(--border-strong)", strokeWidth: 1 }
const dotStyle = { r: 3, fill: "var(--accent)", strokeWidth: 0 }
const activeDotStyle = { r: 5, fill: "var(--accent)" }

export default function GrowthChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <LineChart data={data} margin={chartMargin}>
        <CartesianGrid stroke="var(--border)" strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="label" tick={axisStyle} axisLine={false} tickLine={false} />
        <YAxis tick={axisStyle} axisLine={false} tickLine={false} width={36} />
        <Tooltip content={<ChartTooltip />} cursor={cursor} />
        <Line
          type="monotone"
          dataKey="members"
          stroke="var(--accent)"
          strokeWidth={2}
          dot={dotStyle}
          activeDot={activeDotStyle}
          animationDuration={900}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}
