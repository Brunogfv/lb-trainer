import { useNavigate, useParams } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Card, CardBody, CardHeader } from '@/components/ui/Card'
import { PageHeader } from '@/components/shared/PageHeader'
import { useExercise, useCreateExercise, useUpdateExercise } from '@/hooks/useExercises'
import { MuscleGroup, Equipment, DifficultyLevel } from '@/types'
import { useEffect } from 'react'

const exerciseSchema = z.object({
  name: z.string().min(3, 'Nome deve ter no mínimo 3 caracteres'),
  description: z.string().optional(),
  muscleGroup: z.nativeEnum(MuscleGroup),
  equipment: z.nativeEnum(Equipment),
  difficulty: z.nativeEnum(DifficultyLevel),
  videoUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  imageUrl: z.string().url('URL inválida').optional().or(z.literal('')),
  instructions: z.string().optional(),
})

type ExerciseFormData = z.infer<typeof exerciseSchema>

const muscleGroupOptions = [
  { value: MuscleGroup.CHEST, label: 'Peito' },
  { value: MuscleGroup.BACK, label: 'Costas' },
  { value: MuscleGroup.SHOULDERS, label: 'Ombros' },
  { value: MuscleGroup.BICEPS, label: 'Bíceps' },
  { value: MuscleGroup.TRICEPS, label: 'Tríceps' },
  { value: MuscleGroup.LEGS, label: 'Pernas' },
  { value: MuscleGroup.GLUTES, label: 'Glúteos' },
  { value: MuscleGroup.CORE, label: 'Abdômen' },
  { value: MuscleGroup.FULL_BODY, label: 'Corpo Inteiro' },
  { value: MuscleGroup.CARDIO, label: 'Cardio' },
]

const equipmentOptions = [
  { value: Equipment.BARBELL, label: 'Barra' },
  { value: Equipment.DUMBBELL, label: 'Halteres' },
  { value: Equipment.KETTLEBELL, label: 'Kettlebell' },
  { value: Equipment.MACHINE, label: 'Máquina' },
  { value: Equipment.CABLE, label: 'Cabo' },
  { value: Equipment.BODYWEIGHT, label: 'Peso Corporal' },
  { value: Equipment.BAND, label: 'Elástico' },
  { value: Equipment.MEDICINE_BALL, label: 'Bola Medicinal' },
  { value: Equipment.OTHER, label: 'Outro' },
]

const difficultyOptions = [
  { value: DifficultyLevel.BEGINNER, label: 'Iniciante' },
  { value: DifficultyLevel.INTERMEDIATE, label: 'Intermediário' },
  { value: DifficultyLevel.ADVANCED, label: 'Avançado' },
]

export function ExerciseForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const isEditing = !!id

  const { data: exerciseData } = useExercise(id || '')
  const { mutate: createExercise, isPending: isCreating } = useCreateExercise()
  const { mutate: updateExercise, isPending: isUpdating } = useUpdateExercise(id || '')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ExerciseFormData>({
    resolver: zodResolver(exerciseSchema),
    defaultValues: {
      muscleGroup: MuscleGroup.CHEST,
      equipment: Equipment.DUMBBELL,
      difficulty: DifficultyLevel.INTERMEDIATE,
    },
  })

  useEffect(() => {
    if (exerciseData?.data) {
      const e = exerciseData.data
      reset({
        name: e.name,
        description: e.description || '',
        muscleGroup: e.muscleGroup,
        equipment: e.equipment,
        difficulty: e.difficulty,
        videoUrl: e.videoUrl || '',
        imageUrl: e.imageUrl || '',
        instructions: e.instructions || '',
      })
    }
  }, [exerciseData, reset])

  const onSubmit = (data: ExerciseFormData) => {
    if (isEditing) {
      updateExercise(data, {
        onSuccess: () => navigate('/exercises'),
      })
    } else {
      createExercise(data, {
        onSuccess: () => navigate('/exercises'),
      })
    }
  }

  return (
    <div>
      <PageHeader
        title={isEditing ? 'Editar Exercício' : 'Novo Exercício'}
        breadcrumbs={[
          { label: 'Exercícios', href: '/exercises' },
          { label: isEditing ? 'Editar' : 'Novo' },
        ]}
      />

      <Card>
        <CardHeader>
          <h3 className="text-sm font-semibold text-gray-900">Informações do Exercício</h3>
        </CardHeader>
        <CardBody>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Input
                label="Nome do Exercício"
                placeholder="Ex: Supino Reto"
                error={errors.name?.message}
                {...register('name')}
              />
              <Select
                label="Grupo Muscular"
                options={muscleGroupOptions}
                error={errors.muscleGroup?.message}
                {...register('muscleGroup')}
              />
              <Select
                label="Equipamento"
                options={equipmentOptions}
                error={errors.equipment?.message}
                {...register('equipment')}
              />
              <Select
                label="Dificuldade"
                options={difficultyOptions}
                error={errors.difficulty?.message}
                {...register('difficulty')}
              />
              <Input
                label="URL do Vídeo (opcional)"
                placeholder="https://youtube.com/..."
                error={errors.videoUrl?.message}
                {...register('videoUrl')}
              />
              <Input
                label="URL da Imagem (opcional)"
                placeholder="https://..."
                error={errors.imageUrl?.message}
                {...register('imageUrl')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição
              </label>
              <textarea
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                rows={2}
                placeholder="Descrição do exercício..."
                {...register('description')}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Instruções
              </label>
              <textarea
                className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent"
                rows={4}
                placeholder="Instruções passo a passo para execução do exercício..."
                {...register('instructions')}
              />
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="submit" isLoading={isCreating || isUpdating}>
                {isEditing ? 'Salvar Alterações' : 'Criar Exercício'}
              </Button>
              <Button type="button" variant="outline" onClick={() => navigate(-1)}>
                Cancelar
              </Button>
            </div>
          </form>
        </CardBody>
      </Card>
    </div>
  )
}
