import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse, PagedResponse } from '@/types/api';
import { WorkoutPlan, WorkoutSession, ExerciseSet } from '@/types/workout';

export const workoutService = {
  async getPlans() {
    return api.get<ApiResponse<WorkoutPlan[]>>(ENDPOINTS.WORKOUT_PLANS);
  },

  async getPlan(id: string) {
    return api.get<ApiResponse<WorkoutPlan>>(`${ENDPOINTS.WORKOUT_PLANS}/${id}`);
  },

  async startSession(dayId: string) {
    return api.post<ApiResponse<WorkoutSession>>(`${ENDPOINTS.WORKOUT_SESSIONS}`, { dayId });
  },

  async getSession(sessionId: string) {
    return api.get<ApiResponse<WorkoutSession>>(`${ENDPOINTS.WORKOUT_SESSIONS}/${sessionId}`);
  },

  async logSet(sessionId: string, data: { exerciseSet: { exerciseId: string; weight: number; reps: number; setNumber: number } }) {
    return api.post<ApiResponse<ExerciseSet>>(`${ENDPOINTS.WORKOUT_SESSIONS}/${sessionId}/sets`, data);
  },

  async completeSession(sessionId: string) {
    return api.patch<ApiResponse<void>>(`${ENDPOINTS.WORKOUT_SESSIONS}/${sessionId}/complete`);
  },

  async getExerciseHistory(exerciseId: string) {
    return api.get<ApiResponse<any[]>>(`${ENDPOINTS.EXERCISES}/${exerciseId}/history`);
  },

  async generatePlan(data: { clientId?: string; daysPerWeek: number; focus?: string }) {
    return api.post<ApiResponse<WorkoutPlan>>(ENDPOINTS.AI.GENERATE_PLAN, data);
  },
};
