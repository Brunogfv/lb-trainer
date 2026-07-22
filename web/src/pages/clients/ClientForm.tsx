import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { PageHeader } from '@/components/shared/PageHeader'
import { useClient, useCreateClient, useUpdateClient } from '@/hooks/useClients'
import { ClientStatus, GoalType } from '@/types'
import { useEffect } from 'react'

const clientSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  email: z.string().email('Email inválido'),
  phone: z.string().optional(),
  status: z.nativeEnum(ClientStatus),
  goal: z.nativeEnum(GoalType),
  birthDate: z.string().optional(),
  height: z.coerce.number().positive('Altura inválida').optional(),
  initialWeight: z.coerce.number().positive('Peso inválido').optional(),
  observations: z.string().optional(),
})

type ClientFormData = z.infer<typeof clientSchema>

const statusOptions = [
  { value: ClientStatus.ACTIVE, label: 'Ativo' },
  { value: ClientStatus.INACTIVE, label: 'Inativo' },
  { value: ClientStatus.PAUSED, label: 'Pausado' },
]

const goalOptions = [
  { value: GoalType.WEIGHT_LOSS, label: 'Emagrecimento' },
  { value: GoalType.MUSCLE_GAIN, label: 'Hipertrofia' },
  { value: GoalType.MAINTENANCE, label: 'Manutenção' },
  { value: GoalType.ENDURANCE, label: 'Resistência' },
  { value: GoalType.STRENGTH, label: 'Força' },
  { value: GoalType.GENERAL, label: 'Geral' },
]

export function ClientForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = !!id

  const { data: clientData } = useClient(id || '')
  const { mutate: createClient, isPending: isCreating } = useCreateClient()
  const { mutate: updateClient, isPending: isUpdating } = useUpdateClient(id || '')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ClientFormData>({
    resolver: zodResolver(clientSchema),
    defaultValues: {
      status: ClientStatus.ACTIVE,
      goal: GoalType.GENERAL,
    },
  })

  useEffect(() => {
    if (clientData?.data) {
      const c = clientData.data
      reset({
        name: c.name,
        email: c.email,
        phone: c.phone || '',
        status: c.status,
        goal: c.goal,
        birthDate: c.birthDate ? c.birthDate.split('T')[0] : '',
        height: c.height,
        initialWeight: c.initialWeight,
        observations: c.observations || '',
      })
    }
  }, [clientData, reset])

  const onSubmit = (data: ClientFormData) => {
    if (isEditing) {
      updateClient(data, {
        onSuccess: () => navigate(`/clients/${id}`),
      })
    } else {
      createClient(data, {
        onSuccess: () => navigate('/clients'),
      })
    }
  }

  return (
    <div>
      <PageHeader
        title={isEditing ? 'Editar Aluno' : 'Novo Aluno'}
        breadcrumbs={[
          { label: 'Alunos', href: '/clients' },
          { label: isEditing ? 'Editar' : 'Novo' },
        ]}
      />

      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-gray-900">
            {isEditing ? 'Editar informações do aluno' : 'Informações do aluno'}
          </h3>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nome completo"
                placeholder="Nome do aluno"
                error={errors.name?.message}
                {...register('name')}
              />
              <Input
                label="Email"
                type="email"
                placeholder="email@exemplo.com"
                error={errors.email?.message}
                {...register('email')}
              />
              <Input
                label="Telefone"
                placeholder="(11) 99999-9999"
                error={errors.phone?.message}
                {...register('phone')}
              />
              <Input
                label="Data de Nascimento"
                type="date"
                error={errors.birthDate?.message}
                {...register('birthDate')}
              />
              <Select
                label="Status"
                options={statusOptions}
                error={errors.status?.message}
                {...register('status')}
              />
              <Select
                label="Objetivo"
                options={goalOptions}
                error={errors.goal?.message}
                {...register('goal')}
              />
              <Input
                label="Altura (cm)"
                type="number"
                placeholder="170"
                error={errors.height?.message}
                {...register('height')}
              />
              <Input
                label="Peso Inicial (kg)"
                type="number"
                step="0.1"
                placeholder="75.0"
                error={errors.initialWeight?.message}
                {...register('initialWeight')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Observações
              </label>
              <textarea
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                rows={3}
                placeholder="Observações sobre o aluno..."
                {...register('observations')}
              />
              {errors.observations && (
                <p className="mt-1 text-sm text-danger-500">{errors.observations.message}</p>
              )}
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" isLoading={isCreating || isUpdating}>
                {isEditing ? 'Salvar Alterações' : 'Criar Aluno'}
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => navigate(-1)}
              >
                Cancelar
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
