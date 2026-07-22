export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api'

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
    ME: '/auth/me',
  },
  CLIENTS: {
    BASE: '/clients',
    BY_ID: (id: string) => `/clients/${id}`,
    CHURN_ANALYSIS: (clientId: string) => `/clients/${clientId}/churn-analysis`,
  },
  WORKOUTS: {
    BASE: '/workout-plans',
    BY_ID: (id: string) => `/workout-plans/${id}`,
    GENERATE: '/workout-plans/generate',
  },
  EXERCISES: {
    BASE: '/exercises',
    BY_ID: (id: string) => `/exercises/${id}`,
  },
  PROGRESS: {
    BASE: '/progress',
    BY_CLIENT: (clientId: string) => `/progress/client/${clientId}`,
    BY_ID: (id: string) => `/progress/${id}`,
    ANALYSIS: (clientId: string) => `/progress/${clientId}/analysis`,
    FORM_ANALYSIS: '/progress/form-analysis',
  },
  PAYMENTS: {
    BASE: '/payments',
    BY_ID: (id: string) => `/payments/${id}`,
  },
  DASHBOARD: {
    STATS: '/dashboard/stats',
  },
  CHATBOT: {
    ASK: '/chatbot/ask',
  },
} as const
