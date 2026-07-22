import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse } from '@/types/api';
import { Exercise } from '@/types/exercise';

export const exerciseService = {
  async getExercises(filters?: { muscleGroup?: string; equipment?: string; difficulty?: string }) {
    return api.get<ApiResponse<Exercise[]>>(ENDPOINTS.EXERCISES, { params: filters });
  },

  async getExercise(id: string) {
    return api.get<ApiResponse<Exercise>>(`${ENDPOINTS.EXERCISES}/${id}`);
  },
};
