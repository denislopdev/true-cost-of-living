import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
  'var(--chart-6)',
  'var(--chart-7)',
  'var(--chart-8)',
  'var(--chart-9)',
]

interface Props {
  data: { id: string; label: string; amount: number }[]
  currencyFormat: (n: number) => string
}

export function CategoryDonut({ data, currencyFormat }: Props) {
  if (data.length === 0) {
    return (
      <p className="muted" role="status">
        Add expenses to see category share.
      </p>
    )
  }

  return (
    <div style={{ width: '100%', height: 260 }} aria-label="Category share chart">
      <ResponsiveContainer>
        <PieChart>
          <Pie
            data={data}
            dataKey="amount"
            nameKey="label"
            innerRadius={58}
            outerRadius={90}
            paddingAngle={2}
          >
            {data.map((entry, i) => (
              <Cell key={entry.id} fill={COLORS[i % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => currencyFormat(Number(value ?? 0))}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  )
}
