import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useForm, useFieldArray } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { PageHeader } from '@/components/shared/PageHeader'
import { useWorkoutPlan, useCreateWorkoutPlan, useUpdateWorkoutPlan } from '@/hooks/useWorkoutPlans'
import { useExercises } from '@/hooks/useExercises'
import { useClients } from '@/hooks/useClients'
import { WorkoutStatus, DifficultyLevel, type Exercise } from '@/types'
import { Plus, Trash2, GripVertical } from 'lucide-react'

const exerciseSchema = z.object({
  exerciseId: z.string().min(1, 'Selecione um exercício'),
  sets: z.coerce.number().min(1, 'Mínimo 1 série'),
  reps: z.coerce.number().min(1, 'Mínimo 1 repetição'),
  weight: z.coerce.number().optional(),
  restTime: z.coerce.number().optional(),
  notes: z.string().optional(),
  order: z.coerce.number(),
})

const daySchema = z.object({
  name: z.string().min(1, 'Nome do dia é obrigatório'),
  order: z.coerce.number(),
  exercises: z.array(exerciseSchema),
})

const planSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  description: z.string().optional(),
  status: z.nativeEnum(WorkoutStatus),
  difficulty: z.nativeEnum(DifficultyLevel),
  clientId: z.string().optional(),
  days: z.array(daySchema),
})

type PlanFormData = z.infer<typeof planSchema>

const statusOptions = [
  { value: WorkoutStatus.ACTIVE, label: 'Ativo' },
  { value: WorkoutStatus.INACTIVE, label: 'Inativo' },
]

const difficultyOptions = [
  { value: DifficultyLevel.BEGINNER, label: 'Iniciante' },
  { value: DifficultyLevel.INTERMEDIATE, label: 'Intermediário' },
  { value: DifficultyLevel.ADVANCED, label: 'Avançado' },
]

export function WorkoutPlanForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = !!id

  const { data: planData } = useWorkoutPlan(id || '')
  const { data: exercisesData } = useExercises({ size: 200 })
  const { data: clientsData } = useClients({ size: 200 })
  const { mutate: createPlan, isPending: isCreating } = useCreateWorkoutPlan()
  const { mutate: updatePlan, isPending: isUpdating } = useUpdateWorkoutPlan(id || '')

  const exercises: Exercise[] = exercisesData?.data?.content || []
  const clients = clientsData?.data?.content || []

  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors },
  } = useForm<PlanFormData>({
    resolver: zodResolver(planSchema),
    defaultValues: {
      status: WorkoutStatus.ACTIVE,
      difficulty: DifficultyLevel.INTERMEDIATE,
      days: [],
    },
  })

  const { fields: dayFields, append: appendDay, remove: removeDay } = useFieldArray({
    control,
    name: 'days',
  })

  useEffect(() => {
    if (planData?.data) {
      const p = planData.data
      reset({
        name: p.name,
        description: p.description || '',
        status: p.status,
        difficulty: p.difficulty,
        clientId: p.clientId || '',
        days: p.days.map((d) => ({
          name: d.name,
          order: d.order,
          exercises: d.exercises.map((e) => ({
            exerciseId: e.exerciseId,
            sets: e.sets,
            reps: e.reps,
            weight: e.weight,
            restTime: e.restTime,
            notes: e.notes || '',
            order: e.order,
          })),
        })),
      })
    }
  }, [planData, reset])

  const onSubmit = (data: PlanFormData) => {
    if (isEditing) {
      updatePlan(data, {
        onSuccess: () => navigate(`/workouts/${id}`),
      })
    } else {
      createPlan(data, {
        onSuccess: () => navigate('/workouts'),
      })
    }
  }

  const addDay = () => {
    appendDay({
      name: `Dia ${dayFields.length + 1}`,
      order: dayFields.length + 1,
      exercises: [],
    })
  }

  return (
    <div>
      <PageHeader
        title={isEditing ? 'Editar Plano de Treino' : 'Novo Plano de Treino'}
        breadcrumbs={[
          { label: 'Planos de Treino', href: '/workouts' },
          { label: isEditing ? 'Editar' : 'Novo' },
        ]}
      />

      <form onSubmit={handleSubmit(onSubmit)}>
        <Card className="mb-6">
          <CardHeader>
            <h3 className="text-sm font-semibold text-gray-900">Informações do Plano</h3>
          </CardHeader>
          <CardBody>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nome do Plano"
                placeholder="Ex: Treino A - Superior"
                error={errors.name?.message}
                {...register('name')}
              />
              <Select
                label="Aluno (opcional)"
                options={clients.map((c) => ({ value: c.id, label: c.name }))}
                placeholder="Selecione um aluno"
                error={errors.clientId?.message}
                {...register('clientId')}
              />
              <Select
                label="Dificuldade"
                options={difficultyOptions}
                error={errors.difficulty?.message}
                {...register('difficulty')}
              />
              <Select
                label="Status"
                options={statusOptions}
                error={errors.status?.message}
                {...register('status')}
              />
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição
              </label>
              <textarea
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                rows={2}
                placeholder="Descrição do plano..."
                {...register('description')}
              />
            </div>
          </CardBody>
        </Card>

        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Dias de Treino</h3>
            <Button type="button" variant="outline" size="sm" leftIcon={<Plus className="h-4 w-4" />} onClick={addDay}>
              Adicionar Dia
            </Button>
          </div>

          {dayFields.map((day, dayIndex) => (
            <Card key={day.id} className="mb-4">
              <CardBody>
                <div className="flex items-center gap-3 mb-4">
                  <GripVertical className="h-5 w-5 text-gray-300" />
                  <Input
                    label="Nome do Dia"
                    className="flex-1"
                    error={errors.days?.[dayIndex]?.name?.message}
                    {...register(`days.${dayIndex}.name`)}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="mt-6"
                    onClick={() => removeDay(dayIndex)}
                  >
                    <Trash2 className="h-4 w-4 text-danger-500" />
                  </Button>
                </div>
              </CardBody>
            </Card>
          ))}

          {dayFields.length === 0 && (
            <Card>
              <CardBody>
                <p className="text-center text-sm text-gray-500 py-4">
                  Nenhum dia adicionado. Clique em "Adicionar Dia" para começar.
                </p>
              </CardBody>
            </Card>
          )}
        </div>

        <div className="flex gap-3">
          <Button type="submit" isLoading={isCreating || isUpdating}>
            {isEditing ? 'Salvar Alterações' : 'Criar Plano'}
          </Button>
          <Button type="button" variant="outline" onClick={() => navigate(-1)}>
            Cancelar
          </Button>
        </div>
      </form>
    </div>
  )
}
