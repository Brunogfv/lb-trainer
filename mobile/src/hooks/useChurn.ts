import { useQuery } from '@tanstack/react-query';
import { churnService } from '@/services/churn.service';

export function useChurnAnalysis(clientId: string) {
  return useQuery({
    queryKey: ['churn', clientId],
    queryFn: () => churnService.analyze(clientId).then((r) => r.data),
    enabled: !!clientId,
  });
}
