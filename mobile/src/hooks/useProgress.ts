import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { progressService } from '@/services/progress.service';

export function useProgressTimeline(clientId?: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ['progress', clientId, startDate, endDate],
    queryFn: () => progressService.getProgress(clientId, startDate, endDate).then((r) => r.data),
    enabled: !!clientId,
  });
}

export function useLogProgress() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { weight: number; date: string; notes?: string; measurements?: { type: string; value: number; unit: string }[] }) =>
      progressService.logProgress(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['progress'] });
    },
  });
}

export function useProgressAnalysis(clientId: string) {
  return useQuery({
    queryKey: ['progress-analysis', clientId],
    queryFn: () => progressService.getAnalysis(clientId).then((r) => r.data),
    enabled: !!clientId,
  });
}

export function useFormAnalysis() {
  return useMutation({
    mutationFn: (formData: FormData) => progressService.analyzeForm(formData),
  });
}
