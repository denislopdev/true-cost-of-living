import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'
import { CSS_CHART_COLORS, SHARE_CHART_COLORS } from './chartColors'

interface Props {
  data: { id: string; label: string; amount: number }[]
  currencyFormat: (n: number) => string
  height?: number
  solidColors?: boolean
  animate?: boolean
  hideTooltip?: boolean
}

export function CategoryDonut({
  data,
  currencyFormat,
  height = 260,
  solidColors = false,
  animate = true,
  hideTooltip = false,
}: Props) {
  if (data.length === 0) {
    return (
      <p className="muted" role="status">
        Add expenses to see category share.
      </p>
    )
  }

  const colors = solidColors ? SHARE_CHART_COLORS : CSS_CHART_COLORS
  const prefersReduced =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const runAnimation = animate && !prefersReduced

  return (
    <div
      style={{ width: '100%', height }}
      aria-label="Category share chart"
    >
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="label"
            innerRadius={height * 0.22}
            outerRadius={height * 0.35}
            paddingAngle={2}
            isAnimationActive={runAnimation}
            animationBegin={120}
            animationDuration={900}
            animationEasing="ease-out"
          >
            {data.map((entry, i) => (
              <Cell key={entry.id} fill={colors[i % colors.length]} />
            ))}
          </Pie>
          {hideTooltip ? null : (
            <Tooltip
              formatter={(value) => currencyFormat(Number(value ?? 0))}
            />
          )}
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
