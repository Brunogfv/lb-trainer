import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable } from '@/components/datatable/DataTable'
import { PageHeader } from '@/components/shared/PageHeader'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Select'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Modal } from '@/components/ui/Modal'
import { useWorkoutPlans, useGeneratePlan } from '@/hooks/useWorkoutPlans'
import { useClients } from '@/hooks/useClients'
import { WorkoutStatus, type WorkoutPlan, type Client } from '@/types'
import { Plus, Sparkles } from 'lucide-react'

const statusOptions = [
  { value: '', label: 'Todos os status' },
  { value: WorkoutStatus.ACTIVE, label: 'Ativo' },
  { value: WorkoutStatus.INACTIVE, label: 'Inativo' },
  { value: WorkoutStatus.COMPLETED, label: 'Concluído' },
]

const difficultyLabels: Record<string, string> = {
  BEGINNER: 'Iniciante',
  INTERMEDIATE: 'Intermediário',
  ADVANCED: 'Avançado',
}

export function WorkoutPlanList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(0)
  const [showGenerate, setShowGenerate] = useState(false)
  const [generateClientId, setGenerateClientId] = useState('')
  const [generateDays, setGenerateDays] = useState(4)
  const [generateFocus, setGenerateFocus] = useState('')

  const { data, isLoading } = useWorkoutPlans({
    search,
    status: status as WorkoutStatus | undefined,
    page,
    size: 10,
  })
  const { data: clientsData } = useClients({ size: 200 })
  const { mutate: generatePlan, isPending: isGenerating } = useGeneratePlan()

  const plans: WorkoutPlan[] = data?.data?.content || []
  const clients: Client[] = clientsData?.data?.content || []

  const clientOptions = clients.map((c) => ({ value: c.id, label: c.name }))

  const columns = [
    { key: 'name', header: 'Nome', sortable: true },
    {
      key: 'clientName',
      header: 'Aluno',
      sortable: true,
      render: (plan: WorkoutPlan) => plan.clientName || '-',
    },
    {
      key: 'difficulty',
      header: 'Dificuldade',
      render: (plan: WorkoutPlan) => difficultyLabels[plan.difficulty] || plan.difficulty,
    },
    {
      key: 'days',
      header: 'Dias',
      render: (plan: WorkoutPlan) => `${plan.days?.length || 0} dias`,
    },
    {
      key: 'status',
      header: 'Status',
      render: (plan: WorkoutPlan) => <Badge status={plan.status} />,
    },
  ]

  function handleGenerate() {
    generatePlan(
      { clientId: generateClientId || undefined, daysPerWeek: generateDays, focus: generateFocus || undefined },
      {
        onSuccess: () => {
          setShowGenerate(false)
          setGenerateClientId('')
          setGenerateDays(4)
          setGenerateFocus('')
        },
      }
    )
  }

  return (
    <div>
      <PageHeader
        title="Planos de Treino"
        actions={
          <div className="flex gap-2">
            <Button
              leftIcon={<Sparkles className="h-4 w-4" />}
              variant="secondary"
              onClick={() => setShowGenerate(true)}
            >
              Gerar com IA
            </Button>
            <Button
              leftIcon={<Plus className="h-4 w-4" />}
              onClick={() => navigate('/workouts/new')}
            >
              Novo Plano
            </Button>
          </div>
        }
      />

      <div className="flex gap-4 mb-4">
        <div className="w-48">
          <Select
            options={statusOptions}
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(0) }}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={plans}
        page={page}
        totalElements={data?.data?.totalElements || 0}
        onPageChange={setPage}
        onSearch={setSearch}
        searchValue={search}
        searchPlaceholder="Buscar planos de treino..."
        isLoading={isLoading}
        emptyMessage="Nenhum plano de treino encontrado"
        onRowClick={(plan) => navigate(`/workouts/${plan.id}`)}
      />

      <Modal isOpen={showGenerate} onClose={() => setShowGenerate(false)} title="Gerar Plano com IA" size="md">
        <div className="space-y-4">
          <div>
            <Select
              label="Aluno (opcional)"
              options={[{ value: '', label: 'Sem aluno específico' }, ...clientOptions]}
              value={generateClientId}
              onChange={(e) => setGenerateClientId(e.target.value)}
            />
          </div>
          <div>
            <Input
              label="Dias por semana"
              type="number"
              min={2}
              max={7}
              value={String(generateDays)}
              onChange={(e) => setGenerateDays(Number(e.target.value))}
            />
          </div>
          <div>
            <Input
              label="Foco (opcional)"
              placeholder="Ex: hipertrofia, emagrecimento, força..."
              value={generateFocus}
              onChange={(e) => setGenerateFocus(e.target.value)}
            />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button variant="outline" onClick={() => setShowGenerate(false)}>Cancelar</Button>
            <Button onClick={handleGenerate} isLoading={isGenerating} leftIcon={<Sparkles className="h-4 w-4" />}>
              Gerar
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
