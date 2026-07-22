import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { progressService } from '@/services/progress.service'
import type { ProgressFormData, PaginationParams } from '@/types'

export function useClientProgress(clientId: string, params?: PaginationParams) {
  return useQuery({
    queryKey: ['progress', clientId, params],
    queryFn: () => progressService.listByClient(clientId, params),
    enabled: !!clientId,
  })
}

export function useCreateProgress() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: ProgressFormData) => progressService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}

export function useDeleteProgress() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => progressService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress'] })
    },
  })
}

export function useProgressAnalysis(clientId: string) {
  return useQuery({
    queryKey: ['progress-analysis', clientId],
    queryFn: () => progressService.analysis(clientId),
    enabled: !!clientId,
  })
}

export function useFormAnalysis() {
  return useMutation({
    mutationFn: (formData: FormData) => progressService.formAnalysis(formData),
  })
}
