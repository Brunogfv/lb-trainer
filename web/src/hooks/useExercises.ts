import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { exerciseService } from '@/services/exercise.service'
import type { ExerciseFormData, ExerciseFilterParams } from '@/types'

export function useExercises(params?: ExerciseFilterParams) {
  return useQuery({
    queryKey: ['exercises', params],
    queryFn: () => exerciseService.list(params),
  })
}

export function useExercise(id: string) {
  return useQuery({
    queryKey: ['exercises', id],
    queryFn: () => exerciseService.getById(id),
    enabled: !!id,
  })
}

export function useCreateExercise() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ExerciseFormData) => exerciseService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exercises'] })
    },
  })
}

export function useUpdateExercise(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<ExerciseFormData>) => exerciseService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exercises'] })
    },
  })
}

export function useDeleteExercise() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => exerciseService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['exercises'] })
    },
  })
}
