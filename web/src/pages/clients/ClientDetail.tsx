import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/shared/PageHeader'
import { Avatar } from '@/components/shared/Avatar'
import { WeightChart } from '@/components/charts/WeightChart'
import { EmptyState } from '@/components/shared/EmptyState'
import { useClient } from '@/hooks/useClients'
import { useClientProgress } from '@/hooks/useProgress'
import { useChurnAnalysis } from '@/hooks/useChurn'
import { formatDate, formatPhone, formatWeight, formatHeight } from '@/utils/format'
import { Edit, Dumbbell, TrendingUp, Activity, User, AlertTriangle } from 'lucide-react'

const goalLabels: Record<string, string> = {
  WEIGHT_LOSS: 'Emagrecimento',
  MUSCLE_GAIN: 'Hipertrofia',
  MAINTENANCE: 'Manutenção',
  ENDURANCE: 'Resistência',
  STRENGTH: 'Força',
  GENERAL: 'Geral',
}

export function ClientDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: clientData, isLoading } = useClient(id || '')
  const { data: progressData } = useClientProgress(id || '')

  const { data: churnData } = useChurnAnalysis(id || '')

  const client = clientData?.data
  const progress = progressData?.data?.content || []
  const churn = churnData?.data

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-6 w-6 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!client) {
    return (
      <EmptyState
        icon={<User className="h-12 w-12" />}
        title="Aluno não encontrado"
        description="O aluno que você está procurando não existe ou foi removido."
        action={<Button onClick={() => navigate('/clients')}>Voltar</Button>}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title={client.name}
        breadcrumbs={[
          { label: 'Alunos', href: '/clients' },
          { label: client.name },
        ]}
        actions={
          <Button
            leftIcon={<Edit className="h-4 w-4" />}
            onClick={() => navigate(`/clients/${id}/edit`)}
          >
            Editar
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <Card>
            <CardBody>
              <div className="text-center">
                <Avatar name={client.name} size="lg" className="mx-auto mb-3" />
                <h3 className="text-lg font-semibold text-gray-900">{client.name}</h3>
                <div className="mt-2">
                  <Badge status={client.status} />
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <div>
                  <p className="text-xs text-gray-500">Email</p>
                  <p className="text-sm text-gray-900">{client.email}</p>
                </div>
                {client.phone && (
                  <div>
                    <p className="text-xs text-gray-500">Telefone</p>
                    <p className="text-sm text-gray-900">{formatPhone(client.phone)}</p>
                  </div>
                )}
                <div>
                  <p className="text-xs text-gray-500">Objetivo</p>
                  <p className="text-sm text-gray-900">{goalLabels[client.goal] || client.goal}</p>
                </div>
                {client.birthDate && (
                  <div>
                    <p className="text-xs text-gray-500">Data de Nascimento</p>
                    <p className="text-sm text-gray-900">{formatDate(client.birthDate)}</p>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900">Medidas Atuais</h3>
            </CardHeader>
            <CardBody>
              <div className="grid grid-cols-2 gap-4">
                {client.height && (
                  <div>
                    <p className="text-xs text-gray-500">Altura</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatHeight(client.height)}
                    </p>
                  </div>
                )}
                {client.currentWeight && (
                  <div>
                    <p className="text-xs text-gray-500">Peso Atual</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatWeight(client.currentWeight)}
                    </p>
                  </div>
                )}
                {client.initialWeight && (
                  <div>
                    <p className="text-xs text-gray-500">Peso Inicial</p>
                    <p className="text-lg font-semibold text-gray-900">
                      {formatWeight(client.initialWeight)}
                    </p>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>

          {churn && (
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <AlertTriangle className={`h-4 w-4 ${
                    churn.riskLevel === 'CRITICAL' ? 'text-red-500' :
                    churn.riskLevel === 'HIGH' ? 'text-orange-500' :
                    churn.riskLevel === 'MEDIUM' ? 'text-yellow-500' : 'text-green-500'
                  }`} />
                  <h3 className="text-sm font-semibold text-gray-900">Risco de Evasão</h3>
                </div>
              </CardHeader>
              <CardBody>
                <div className="text-center mb-4">
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full text-2xl font-bold ${
                    churn.riskLevel === 'CRITICAL' ? 'bg-red-100 text-red-600' :
                    churn.riskLevel === 'HIGH' ? 'bg-orange-100 text-orange-600' :
                    churn.riskLevel === 'MEDIUM' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-green-100 text-green-600'
                  }`}>
                    {churn.score}
                  </div>
                  <Badge status={
                    churn.riskLevel === 'CRITICAL' ? 'danger' :
                    churn.riskLevel === 'HIGH' ? 'warning' :
                    churn.riskLevel === 'MEDIUM' ? 'warning' : 'success'
                  } />
                </div>
                <p className="text-xs text-gray-500 mb-3">{churn.summary}</p>
                {churn.recommendations.length > 0 && (
                  <ul className="space-y-1">
                    {churn.recommendations.map((r, i) => (
                      <li key={i} className="text-xs text-gray-600 flex gap-2">
                        <span className="text-accent-500 mt-0.5">•</span>
                        {r}
                      </li>
                    ))}
                  </ul>
                )}
              </CardBody>
            </Card>
          )}
        </div>

        <div className="lg:col-span-2 space-y-6">
          <WeightChart data={progress} />

          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900">Planos de Treino</h3>
            </CardHeader>
            <CardBody>
              <EmptyState
                icon={<Dumbbell className="h-8 w-8" />}
                title="Nenhum plano de treino"
                description="Este aluno ainda não possui planos de treino associados."
                action={
                  <Button
                    size="sm"
                    leftIcon={<Dumbbell className="h-4 w-4" />}
                    onClick={() => navigate('/workouts/new')}
                  >
                    Criar Plano
                  </Button>
                }
              />
            </CardBody>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-sm font-semibold text-gray-900">Últimos Progressos</h3>
            </CardHeader>
            <CardBody>
              {progress.length === 0 ? (
                <EmptyState
                  icon={<TrendingUp className="h-8 w-8" />}
                  title="Nenhum progresso registrado"
                  description="Registre as medidas e evoluções do aluno."
                />
              ) : (
                <div className="space-y-3">
                  {progress.slice(0, 5).map((p) => (
                    <div key={p.id} className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
                      <div>
                        <p className="text-sm text-gray-900">
                          {p.weight && `${formatWeight(p.weight)}`}
                          {p.bodyFat && ` | BF: ${p.bodyFat}%`}
                        </p>
                        <p className="text-xs text-gray-400">{formatDate(p.recordedAt)}</p>
                      </div>
                      {p.notes && (
                        <p className="text-xs text-gray-500 max-w-[200px] truncate">{p.notes}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </CardBody>
          </Card>
        </div>
      </div>
    </div>
  )
}
