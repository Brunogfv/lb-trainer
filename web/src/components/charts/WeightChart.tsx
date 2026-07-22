import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'
import { Card, CardHeader, CardBody } from '@/components/ui/Card'
import { formatDateShort } from '@/utils/format'
import type { Progress } from '@/types'

interface WeightChartProps {
  data: Progress[]
  title?: string
}

export function WeightChart({ data, title = 'Evolução do Peso' }: WeightChartProps) {
  const chartData = data
    .filter((p) => p.weight)
    .map((p) => ({
      date: formatDateShort(p.recordedAt),
      peso: p.weight,
    }))
    .reverse()

  if (chartData.length === 0) {
    return (
      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
        </CardHeader>
        <CardBody>
          <p className="text-sm text-gray-500 text-center py-8">
            Nenhum dado de peso registrado
          </p>
        </CardBody>
      </Card>
    )
  }

  return (
    <Card>
      <CardHeader>
        <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
      </CardHeader>
      <CardBody>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
              />
              <YAxis
                tick={{ fontSize: 12 }}
                stroke="#9ca3af"
                domain={['dataMin - 2', 'dataMax + 2']}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="peso"
                stroke="#E94560"
                strokeWidth={2}
                dot={{ fill: '#E94560', r: 4 }}
                activeDot={{ r: 6 }}
                name="Peso (kg)"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </CardBody>
    </Card>
  )
}
