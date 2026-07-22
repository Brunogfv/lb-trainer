export const COLORS = {
  primary: '#1A1A2E',
  secondary: '#16213E',
  accent: '#E94560',
  success: '#34cb6b',
  warning: '#ffc300',
  danger: '#E94545',
} as const

export const STATUS_COLORS = {
  ACTIVE: 'success',
  INACTIVE: 'gray',
  PAUSED: 'warning',
  PAID: 'success',
  PENDING: 'warning',
  OVERDUE: 'danger',
  CANCELLED: 'gray',
  COMPLETED: 'success',
} as const

export const GOAL_LABELS: Record<string, string> = {
  WEIGHT_LOSS: 'Emagrecimento',
  MUSCLE_GAIN: 'Hipertrofia',
  MAINTENANCE: 'Manutenção',
  ENDURANCE: 'Resistência',
  STRENGTH: 'Força',
  GENERAL: 'Geral',
}

export const MUSCLE_GROUP_LABELS: Record<string, string> = {
  CHEST: 'Peito',
  BACK: 'Costas',
  SHOULDERS: 'Ombros',
  BICEPS: 'Bíceps',
  TRICEPS: 'Tríceps',
  LEGS: 'Pernas',
  GLUTES: 'Glúteos',
  CORE: 'Abdômen',
  FULL_BODY: 'Corpo Inteiro',
  CARDIO: 'Cardio',
}

export const EQUIPMENT_LABELS: Record<string, string> = {
  BARBELL: 'Barra',
  DUMBBELL: 'Halteres',
  KETTLEBELL: 'Kettlebell',
  MACHINE: 'Máquina',
  CABLE: 'Cabo',
  BODYWEIGHT: 'Peso Corporal',
  BAND: 'Elástico',
  MEDICINE_BALL: 'Bola Medicinal',
  OTHER: 'Outro',
}

export const DIFFICULTY_LABELS: Record<string, string> = {
  BEGINNER: 'Iniciante',
  INTERMEDIATE: 'Intermediário',
  ADVANCED: 'Avançado',
}

export const STATUS_LABELS: Record<string, string> = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
  PAUSED: 'Pausado',
  PAID: 'Pago',
  PENDING: 'Pendente',
  OVERDUE: 'Vencido',
  CANCELLED: 'Cancelado',
  COMPLETED: 'Concluído',
}

export const PAYMENT_METHOD_LABELS: Record<string, string> = {
  PIX: 'Pix',
  CREDIT_CARD: 'Cartão de Crédito',
  DEBIT_CARD: 'Cartão de Débito',
  CASH: 'Dinheiro',
  BANK_TRANSFER: 'Transferência Bancária',
}
