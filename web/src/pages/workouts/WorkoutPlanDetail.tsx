import { useParams, useNavigate } from 'react-router-dom'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { PageHeader } from '@/components/shared/PageHeader'
import { EmptyState } from '@/components/shared/EmptyState'
import { useWorkoutPlan } from '@/hooks/useWorkoutPlans'
import { Dumbbell, Edit } from 'lucide-react'

const difficultyLabels: Record<string, string> = {
  BEGINNER: 'Iniciante',
  INTERMEDIATE: 'Intermediário',
  ADVANCED: 'Avançado',
}

export function WorkoutPlanDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data, isLoading } = useWorkoutPlan(id || '')

  const plan = data?.data

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="h-6 w-6 border-2 border-accent-500 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!plan) {
    return (
      <EmptyState
        icon={<Dumbbell className="h-12 w-12" />}
        title="Plano não encontrado"
        action={<Button onClick={() => navigate('/workouts')}>Voltar</Button>}
      />
    )
  }

  return (
    <div>
      <PageHeader
        title={plan.name}
        breadcrumbs={[
          { label: 'Planos de Treino', href: '/workouts' },
          { label: plan.name },
        ]}
        actions={
          <Button
            leftIcon={<Edit className="h-4 w-4" />}
            onClick={() => navigate(`/workouts/${id}/edit`)}
          >
            Editar
          </Button>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <Card>
            <CardBody>
              <div className="space-y-3">
                <div>
                  <p className="text-xs text-gray-500">Status</p>
                  <Badge status={plan.status} />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Dificuldade</p>
                  <p className="text-sm font-medium text-gray-900">
                    {difficultyLabels[plan.difficulty] || plan.difficulty}
                  </p>
                </div>
                {plan.clientName && (
                  <div>
                    <p className="text-xs text-gray-500">Aluno</p>
                    <p className="text-sm font-medium text-gray-900">{plan.clientName}</p>
                  </div>
                )}
                {plan.description && (
                  <div>
                    <p className="text-xs text-gray-500">Descrição</p>
                    <p className="text-sm text-gray-700">{plan.description}</p>
                  </div>
                )}
              </div>
            </CardBody>
          </Card>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-lg font-semibold text-gray-900">Dias de Treino</h3>

          {plan.days?.length === 0 ? (
            <EmptyState
              icon={<Dumbbell className="h-8 w-8" />}
              title="Nenhum dia de treino"
              description="Este plano ainda não possui dias cadastrados."
            />
          ) : (
            plan.days?.map((day) => (
              <Card key={day.id}>
                <CardHeader>
                  <h4 className="text-sm font-semibold text-gray-900">{day.name}</h4>
                </CardHeader>
                <CardBody>
                  <div className="divide-y divide-gray-50">
                    {day.exercises.map((exercise) => (
                      <div key={exercise.id} className="flex items-center justify-between py-3 first:pt-0 last:pb-0">
                        <div>
                          <p className="text-sm font-medium text-gray-900">
                            {exercise.exerciseName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {exercise.sets} séries x {exercise.reps} reps
                            {exercise.weight ? ` | ${exercise.weight}kg` : ''}
                            {exercise.restTime ? ` | Descanso: ${exercise.restTime}s` : ''}
                          </p>
                        </div>
                        {exercise.notes && (
                          <p className="text-xs text-gray-400 max-w-[200px] text-right">
                            {exercise.notes}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </CardBody>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
