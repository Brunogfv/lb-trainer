export const API_BASE_URL = 'http://localhost:8080/api/v1';

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    REFRESH: '/auth/refresh',
  },
  CLIENTS: '/clients',
  EXERCISES: '/exercises',
  WORKOUT_PLANS: '/workout-plans',
  WORKOUT_SESSIONS: '/workout-sessions',
  PROGRESS: '/progress',
  NOTIFICATIONS: {
    LIST: '/notifications',
    MARK_READ: (id: string) => `/notifications/${id}/read`,
    SEND: '/notifications/send',
    DEVICE_TOKEN: '/notifications/device-token',
  },
  AI: {
    GENERATE_PLAN: '/workout-plans/generate',
    PROGRESS_ANALYSIS: (clientId: string) => `/progress/${clientId}/analysis`,
    FORM_ANALYSIS: '/progress/form-analysis',
    CHATBOT_ASK: '/chatbot/ask',
    CHURN_ANALYSIS: (clientId: string) => `/clients/${clientId}/churn-analysis`,
  },
};
