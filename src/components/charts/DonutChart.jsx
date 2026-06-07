import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts"
import ChartTooltip from "./ChartTooltip"

export default function DonutChart({ data, prefix }) {
  const total = data.reduce((sum, d) => sum + (d.value || 0), 0)
  return (
    <div className="relative">
      <ResponsiveContainer width="100%" height={260}>
        <PieChart>
          <Tooltip content={<ChartTooltip prefix={prefix} />} />
          <Pie
            data={data}
            dataKey="value"
            nameKey="name"
            innerRadius={66}
            outerRadius={98}
            paddingAngle={3}
            stroke="none"
            animationDuration={800}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={entry.color} />
            ))}
          </Pie>
        </PieChart>
      </ResponsiveContainer>
      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xs text-text-3">Total</span>
        <span className="text-lg font-semibold text-text tabular">
          {prefix === "$" ? "$" + total.toLocaleString("en-US") : total}
        </span>
      </div>
    </div>
  )
}
