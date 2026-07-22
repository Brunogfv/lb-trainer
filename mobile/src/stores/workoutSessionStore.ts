import { create } from 'zustand';

interface WorkoutSet {
  exerciseId: string;
  weight: number;
  reps: number;
  setNumber: number;
  completed: boolean;
}

interface WorkoutSessionState {
  sessionId: string | null;
  sets: WorkoutSet[];
  startTime: string | null;
  setSessionId: (id: string) => void;
  addSet: (set: WorkoutSet) => void;
  clearSession: () => void;
}

export const useWorkoutSessionStore = create<WorkoutSessionState>((set) => ({
  sessionId: null,
  sets: [],
  startTime: null,

  setSessionId: (id) => set({ sessionId: id, startTime: new Date().toISOString() }),

  addSet: (setItem) =>
    set((state) => ({ sets: [...state.sets, setItem] })),

  clearSession: () =>
    set({ sessionId: null, sets: [], startTime: null }),
}));
