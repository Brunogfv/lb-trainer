import { Exercise } from './exercise';

export interface WorkoutPlan {
  id: string;
  name: string;
  description?: string;
  startDate: string;
  endDate?: string;
  days: WorkoutDay[];
  createdBy?: string;
  clientId?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface WorkoutDay {
  id: string;
  name: string;
  order: number;
  exercises: WorkoutExercise[];
  planId?: string;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exercise?: Exercise;
  sets: number;
  reps: number;
  restSeconds?: number;
  order: number;
  notes?: string;
}

export interface WorkoutSession {
  id: string;
  workoutDayId: string;
  workoutDay?: WorkoutDay;
  clientId?: string;
  startTime: string;
  endTime?: string;
  status: 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
  sets: ExerciseSet[];
}

export interface ExerciseSet {
  id?: string;
  sessionId?: string;
  exerciseId: string;
  exercise?: Exercise;
  setNumber: number;
  weight: number;
  reps: number;
  completed: boolean;
  notes?: string;
}
