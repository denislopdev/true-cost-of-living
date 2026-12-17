import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

interface Props {
  income: number
  expenses: number
  currencyFormat: (n: number) => string
}

export function IncomeExpenseBar({ income, expenses, currencyFormat }: Props) {
  const data = [
    {
      name: 'Monthly',
      Income: Math.max(0, income),
      Expenses: Math.max(0, expenses),
    },
  ]

  return (
    <div style={{ width: '100%', height: 240 }} aria-label="Income versus expenses chart">
      <ResponsiveContainer>
        <BarChart data={data} barGap={12}>
          <CartesianGrid strokeDasharray="3 3" stroke="var(--line)" />
          <XAxis dataKey="name" stroke="var(--ink-muted)" />
          <YAxis stroke="var(--ink-muted)" tickFormatter={(v) => `${Math.round(v / 1000)}k`} />
          <Tooltip formatter={(value) => currencyFormat(Number(value ?? 0))} />
          <Legend />
          <Bar dataKey="Income" fill="var(--chart-1)" radius={[8, 8, 0, 0]} />
          <Bar dataKey="Expenses" fill="var(--chart-3)" radius={[8, 8, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
