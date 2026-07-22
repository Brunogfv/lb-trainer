import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { DataTable } from '@/components/datatable/DataTable'
import { PageHeader } from '@/components/shared/PageHeader'
import { Button } from '@/components/ui/Button'
import { Select } from '@/components/ui/Select'
import { useExercises } from '@/hooks/useExercises'
import { MuscleGroup, Equipment, type Exercise } from '@/types'
import { Plus } from 'lucide-react'

const muscleGroupOptions = [
  { value: '', label: 'Todos os grupos' },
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
  { value: '', label: 'Todos os equipamentos' },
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

const difficultyLabels: Record<string, string> = {
  BEGINNER: 'Iniciante',
  INTERMEDIATE: 'Intermediário',
  ADVANCED: 'Avançado',
}

const muscleGroupLabels: Record<string, string> = {
  CHEST: 'Peito',
  BACK: 'Costas',
  SHOULDERS: 'Ombros',
  BICEPS: 'Bíceps',
  TRICEPS: 'Tríceps',
  LEGS: 'Pernas',
  GLUTES: 'Glúteos',
  CORE: 'Abdômen',
  FULL_BODY: 'Corpo Inteiro',
  CARDIO: 'Cardio',
}

export function ExerciseList() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [muscleGroup, setMuscleGroup] = useState('')
  const [equipment, setEquipment] = useState('')
  const [page, setPage] = useState(0)

  const { data, isLoading } = useExercises({
    search,
    muscleGroup: muscleGroup as MuscleGroup | undefined,
    equipment: equipment as Equipment | undefined,
    page,
    size: 10,
  })

  const exercises: Exercise[] = data?.data?.content || []

  const columns = [
    { key: 'name', header: 'Exercício', sortable: true },
    {
      key: 'muscleGroup',
      header: 'Grupo Muscular',
      render: (ex: Exercise) => muscleGroupLabels[ex.muscleGroup] || ex.muscleGroup,
    },
    {
      key: 'equipment',
      header: 'Equipamento',
      render: (ex: Exercise) => {
        const labels: Record<string, string> = {
          BARBELL: 'Barra', DUMBBELL: 'Halteres', KETTLEBELL: 'Kettlebell',
          MACHINE: 'Máquina', CABLE: 'Cabo', BODYWEIGHT: 'Peso Corporal',
          BAND: 'Elástico', MEDICINE_BALL: 'Bola Medicinal', OTHER: 'Outro',
        }
        return labels[ex.equipment] || ex.equipment
      },
    },
    {
      key: 'difficulty',
      header: 'Dificuldade',
      render: (ex: Exercise) => difficultyLabels[ex.difficulty] || ex.difficulty,
    },
  ]

  return (
    <div>
      <PageHeader
        title="Biblioteca de Exercícios"
        actions={
          <Button
            leftIcon={<Plus className="h-4 w-4" />}
            onClick={() => navigate('/exercises/new')}
          >
            Novo Exercício
          </Button>
        }
      />

      <div className="flex gap-4 mb-4">
        <div className="w-48">
          <Select
            options={muscleGroupOptions}
            value={muscleGroup}
            onChange={(e) => { setMuscleGroup(e.target.value); setPage(0) }}
          />
        </div>
        <div className="w-48">
          <Select
            options={equipmentOptions}
            value={equipment}
            onChange={(e) => { setEquipment(e.target.value); setPage(0) }}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={exercises}
        page={page}
        totalElements={data?.data?.totalElements || 0}
        onPageChange={setPage}
        onSearch={setSearch}
        searchValue={search}
        searchPlaceholder="Buscar exercícios..."
        isLoading={isLoading}
        emptyMessage="Nenhum exercício encontrado"
        onRowClick={(ex) => navigate(`/exercises/${ex.id}/edit`)}
      />
    </div>
  )
}
