import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { workoutService } from '@/services/workout.service';
import { useWorkoutSessionStore } from '@/stores/workoutSessionStore';

export function useWorkoutPlans() {
  return useQuery({
    queryKey: ['workout-plans'],
    queryFn: () => workoutService.getPlans().then((r) => r.data),
  });
}

export function useWorkoutPlanDetail(id: string) {
  return useQuery({
    queryKey: ['workout-plans', id],
    queryFn: () => workoutService.getPlan(id).then((r) => r.data),
    enabled: !!id,
  });
}

export function useStartSession() {
  const setSessionId = useWorkoutSessionStore((s) => s.setSessionId);
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (dayId: string) => workoutService.startSession(dayId),
    onSuccess: (response) => {
      setSessionId(response.data.data.id);
      queryClient.invalidateQueries({ queryKey: ['workout-sessions'] });
    },
  });
}

export function useSessionDetail(sessionId: string) {
  return useQuery({
    queryKey: ['workout-sessions', sessionId],
    queryFn: () => workoutService.getSession(sessionId).then((r) => r.data),
    enabled: !!sessionId,
  });
}

export function useLogSet() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      sessionId,
      data,
    }: {
      sessionId: string;
      data: { exerciseSet: { exerciseId: string; weight: number; reps: number; setNumber: number } };
    }) => workoutService.logSet(sessionId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['workout-sessions', variables.sessionId] });
    },
  });
}

export function useCompleteSession() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (sessionId: string) => workoutService.completeSession(sessionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workout-plans'] });
      queryClient.invalidateQueries({ queryKey: ['workout-sessions'] });
    },
  });
}

export function useGeneratePlan() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { clientId?: string; daysPerWeek: number; focus?: string }) =>
      workoutService.generatePlan(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workout-plans'] });
    },
  });
}
