import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable } from '@/components/datatable/DataTable'
import { PageHeader } from '@/components/shared/PageHeader'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Select } from '@/components/ui/Select'
import { useClients } from '@/hooks/useClients'
import { ClientStatus, GoalType, type Client } from '@/types'
import { formatPhone } from '@/utils/format'
import { Plus, UserPlus } from 'lucide-react'

const statusOptions = [
  { value: '', label: 'Todos os status' },
  { value: ClientStatus.ACTIVE, label: 'Ativo' },
  { value: ClientStatus.INACTIVE, label: 'Inativo' },
  { value: ClientStatus.PAUSED, label: 'Pausado' },
]

const goalOptions = [
  { value: '', label: 'Todos os objetivos' },
  { value: GoalType.WEIGHT_LOSS, label: 'Emagrecimento' },
  { value: GoalType.MUSCLE_GAIN, label: 'Hipertrofia' },
  { value: GoalType.MAINTENANCE, label: 'Manutenção' },
  { value: GoalType.ENDURANCE, label: 'Resistência' },
  { value: GoalType.STRENGTH, label: 'Força' },
  { value: GoalType.GENERAL, label: 'Geral' },
]

export function ClientList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [goal, setGoal] = useState('')
  const [page, setPage] = useState(0)

  const { data, isLoading } = useClients({
    search,
    status: status as ClientStatus | undefined,
    goal: goal as GoalType | undefined,
    page,
    size: 10,
  })

  const clients: Client[] = data?.data?.content || []

  const columns = [
    { key: 'name', header: 'Nome', sortable: true },
    { key: 'email', header: 'Email', sortable: true },
    {
      key: 'phone',
      header: 'Telefone',
      render: (client: Client) => client.phone ? formatPhone(client.phone) : '-',
    },
    {
      key: 'status',
      header: 'Status',
      render: (client: Client) => <Badge status={client.status} />,
    },
    {
      key: 'goal',
      header: 'Objetivo',
      render: (client: Client) => {
        const labels: Record<string, string> = {
          WEIGHT_LOSS: 'Emagrecimento',
          MUSCLE_GAIN: 'Hipertrofia',
          MAINTENANCE: 'Manutenção',
          ENDURANCE: 'Resistência',
          STRENGTH: 'Força',
          GENERAL: 'Geral',
        }
        return labels[client.goal] || client.goal
      },
    },
  ]

  return (
    <div>
      <PageHeader
        title="Alunos"
        actions={
          <Button
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => navigate('/clients/new')}
          >
            Novo Aluno
          </Button>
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
        <div className="w-48">
          <Select
            options={goalOptions}
            value={goal}
            onChange={(e) => { setGoal(e.target.value); setPage(0) }}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={clients}
        page={page}
        totalElements={data?.data?.totalElements || 0}
        onPageChange={setPage}
        onSearch={setSearch}
        searchValue={search}
        searchPlaceholder="Buscar por nome ou email..."
        isLoading={isLoading}
        emptyMessage="Nenhum aluno encontrado"
        onRowClick={(client) => navigate(`/clients/${client.id}`)}
      />
    </div>
  )
}
