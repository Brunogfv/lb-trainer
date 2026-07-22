import { useWorkoutSessionStore } from '@/stores/workoutSessionStore'

const mockSet = {
  exerciseId: 'ex-1',
  weight: 50,
  reps: 10,
  setNumber: 1,
  completed: false,
}

beforeEach(() => {
  useWorkoutSessionStore.setState({
    sessionId: null,
    sets: [],
    startTime: null,
  })
})

describe('workoutSessionStore', () => {
  it('should start with initial state', () => {
    const state = useWorkoutSessionStore.getState()
    expect(state.sessionId).toBeNull()
    expect(state.sets).toEqual([])
    expect(state.startTime).toBeNull()
  })

  it('should set session id and start time', () => {
    useWorkoutSessionStore.getState().setSessionId('session-1')
    const state = useWorkoutSessionStore.getState()
    expect(state.sessionId).toBe('session-1')
    expect(state.startTime).not.toBeNull()
  })

  it('should add a set', () => {
    useWorkoutSessionStore.getState().addSet(mockSet)
    const state = useWorkoutSessionStore.getState()
    expect(state.sets).toHaveLength(1)
    expect(state.sets[0]).toEqual(mockSet)
  })

  it('should add multiple sets in order', () => {
    const set2 = { ...mockSet, setNumber: 2 }
    useWorkoutSessionStore.getState().addSet(mockSet)
    useWorkoutSessionStore.getState().addSet(set2)
    const state = useWorkoutSessionStore.getState()
    expect(state.sets).toHaveLength(2)
    expect(state.sets[0].setNumber).toBe(1)
    expect(state.sets[1].setNumber).toBe(2)
  })

  it('should clear session', () => {
    useWorkoutSessionStore.getState().setSessionId('session-1')
    useWorkoutSessionStore.getState().addSet(mockSet)
    useWorkoutSessionStore.getState().clearSession()
    const state = useWorkoutSessionStore.getState()
    expect(state.sessionId).toBeNull()
    expect(state.sets).toEqual([])
    expect(state.startTime).toBeNull()
  })
})
