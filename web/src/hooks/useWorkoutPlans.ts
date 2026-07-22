import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { workoutService } from '@/services/workout.service'
import type { WorkoutPlanFormData, WorkoutFilterParams, GeneratePlanRequest } from '@/types'

export function useWorkoutPlans(params?: WorkoutFilterParams) {
  return useQuery({
    queryKey: ['workout-plans', params],
    queryFn: () => workoutService.list(params),
  })
}

export function useWorkoutPlan(id: string) {
  return useQuery({
    queryKey: ['workout-plans', id],
    queryFn: () => workoutService.getById(id),
    enabled: !!id,
  })
}

export function useCreateWorkoutPlan() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: WorkoutPlanFormData) => workoutService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workout-plans'] })
    },
  })
}

export function useUpdateWorkoutPlan(id: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: Partial<WorkoutPlanFormData>) => workoutService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workout-plans'] })
    },
  })
}

export function useDeleteWorkoutPlan() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => workoutService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workout-plans'] })
    },
  })
}

export function useGeneratePlan() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: GeneratePlanRequest) => workoutService.generate(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workout-plans'] })
    },
  })
}
