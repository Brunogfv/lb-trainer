import { Card, CardBody } from '@/components/ui/Card'
import { PageHeader } from '@/components/shared/PageHeader'
import { Users, Dumbbell, DollarSign, TrendingUp } from 'lucide-react'

const stats = [
  {
    title: 'Total de Alunos',
    value: '24',
    change: '+3 este mês',
    icon: Users,
    color: 'text-accent-500',
    bg: 'bg-accent-50',
  },
  {
    title: 'Treinos Hoje',
    value: '8',
    change: '2 concluídos',
    icon: Dumbbell,
    color: 'text-success-500',
    bg: 'bg-success-50',
  },
  {
    title: 'Pagamentos Pendentes',
    value: 'R$ 1.200',
    change: '4 alunos',
    icon: DollarSign,
    color: 'text-warning-500',
    bg: 'bg-warning-50',
  },
  {
    title: 'Evolução Média',
    value: '78%',
    change: '+5% este mês',
    icon: TrendingUp,
    color: 'text-primary-500',
    bg: 'bg-primary-50',
  },
]

const recentActivities = [
  { client: 'Maria Silva', action: 'completou o treino de hoje', time: 'há 10 min' },
  { client: 'João Santos', action: 'teve progresso registrado', time: 'há 30 min' },
  { client: 'Ana Oliveira', action: 'realizou pagamento', time: 'há 1h' },
  { client: 'Carlos Lima', action: 'iniciou novo plano', time: 'há 2h' },
  { client: 'Beatriz Costa', action: 'atualizou medidas', time: 'há 3h' },
]

export function Dashboard() {
  return (
    <div>
      <PageHeader title="Dashboard" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardBody>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-500">{stat.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{stat.value}</p>
                  <p className="text-xs text-gray-400 mt-1">{stat.change}</p>
                </div>
                <div className={`p-3 rounded-lg ${stat.bg}`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
              </div>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">Atividades Recentes</h3>
          </div>
          <CardBody>
            <div className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-2 w-2 mt-2 rounded-full bg-accent-500 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-900">
                      <span className="font-medium">{activity.client}</span>{' '}
                      {activity.action}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>

        <Card>
          <div className="px-6 py-4 border-b border-gray-100">
            <h3 className="text-sm font-semibold text-gray-900">Próximos Pagamentos</h3>
          </div>
          <CardBody>
            <div className="space-y-4">
              {[
                { name: 'Maria Silva', value: 'R$ 150,00', date: '25/07/2026' },
                { name: 'João Santos', value: 'R$ 200,00', date: '27/07/2026' },
                { name: 'Ana Oliveira', value: 'R$ 180,00', date: '28/07/2026' },
              ].map((payment, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-900">{payment.name}</p>
                    <p className="text-xs text-gray-400">Vence {payment.date}</p>
                  </div>
                  <span className="text-sm font-semibold text-gray-900">
                    {payment.value}
                  </span>
                </div>
              ))}
            </div>
          </CardBody>
        </Card>
      </div>
    </div>
  )
}
