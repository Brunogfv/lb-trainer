import { useQuery } from '@tanstack/react-query';
import { exerciseService } from '@/services/exercise.service';

export function useExercises(filters?: { muscleGroup?: string; equipment?: string; difficulty?: string }) {
  return useQuery({
    queryKey: ['exercises', filters],
    queryFn: () => exerciseService.getExercises(filters).then((r) => r.data),
  });
}

export function useExercise(id: string) {
  return useQuery({
    queryKey: ['exercises', id],
    queryFn: () => exerciseService.getExercise(id).then((r) => r.data),
    enabled: !!id,
  });
}
