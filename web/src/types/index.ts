export enum UserRole {
  ADMIN = 'ADMIN',
  TRAINER = 'TRAINER',
  CLIENT = 'CLIENT',
}

export enum ClientStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  PAUSED = 'PAUSED',
}

export enum WorkoutStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  COMPLETED = 'COMPLETED',
}

export enum GoalType {
  WEIGHT_LOSS = 'WEIGHT_LOSS',
  MUSCLE_GAIN = 'MUSCLE_GAIN',
  MAINTENANCE = 'MAINTENANCE',
  ENDURANCE = 'ENDURANCE',
  STRENGTH = 'STRENGTH',
  GENERAL = 'GENERAL',
}

export enum DifficultyLevel {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

export enum MuscleGroup {
  CHEST = 'CHEST',
  BACK = 'BACK',
  SHOULDERS = 'SHOULDERS',
  BICEPS = 'BICEPS',
  TRICEPS = 'TRICEPS',
  LEGS = 'LEGS',
  GLUTES = 'GLUTES',
  CORE = 'CORE',
  FULL_BODY = 'FULL_BODY',
  CARDIO = 'CARDIO',
}

export enum Equipment {
  BARBELL = 'BARBELL',
  DUMBBELL = 'DUMBBELL',
  KETTLEBELL = 'KETTLEBELL',
  MACHINE = 'MACHINE',
  CABLE = 'CABLE',
  BODYWEIGHT = 'BODYWEIGHT',
  BAND = 'BAND',
  MEDICINE_BALL = 'MEDICINE_BALL',
  OTHER = 'OTHER',
}

export enum PaymentStatus {
  PAID = 'PAID',
  PENDING = 'PENDING',
  OVERDUE = 'OVERDUE',
  CANCELLED = 'CANCELLED',
}

export enum PaymentMethod {
  PIX = 'PIX',
  CREDIT_CARD = 'CREDIT_CARD',
  DEBIT_CARD = 'DEBIT_CARD',
  CASH = 'CASH',
  BANK_TRANSFER = 'BANK_TRANSFER',
}

export interface ApiResponse<T> {
  success: boolean
  data: T
  message?: string
  errors?: string[]
}

export interface PagedResponse<T> {
  content: T[]
  totalElements: number
  totalPages: number
  size: number
  number: number
  first: boolean
  last: boolean
}

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatarUrl?: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  token: string
  refreshToken: string
  expiresIn: number
  user: User
}

export interface AuthTokens {
  accessToken: string
  refreshToken: string
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  phone?: string
  role: UserRole
  cref?: string
}

export interface Client {
  id: string
  name: string
  email: string
  phone?: string
  avatarUrl?: string
  status: ClientStatus
  goal: GoalType
  birthDate?: string
  height?: number
  initialWeight?: number
  currentWeight?: number
  observations?: string
  trainerId: string
  createdAt: string
  updatedAt: string
}

export interface ClientFormData {
  name: string
  email: string
  phone?: string
  status: ClientStatus
  goal: GoalType
  birthDate?: string
  height?: number
  initialWeight?: number
  observations?: string
}

export interface Exercise {
  id: string
  name: string
  description?: string
  muscleGroup: MuscleGroup
  equipment: Equipment
  difficulty: DifficultyLevel
  videoUrl?: string
  imageUrl?: string
  instructions?: string
  trainerId: string
  createdAt: string
  updatedAt: string
}

export interface ExerciseFormData {
  name: string
  description?: string
  muscleGroup: MuscleGroup
  equipment: Equipment
  difficulty: DifficultyLevel
  videoUrl?: string
  imageUrl?: string
  instructions?: string
}

export interface WorkoutPlan {
  id: string
  name: string
  description?: string
  status: WorkoutStatus
  difficulty: DifficultyLevel
  days: WorkoutDay[]
  clientId?: string
  clientName?: string
  trainerId: string
  createdAt: string
  updatedAt: string
}

export interface WorkoutPlanFormData {
  name: string
  description?: string
  status: WorkoutStatus
  difficulty: DifficultyLevel
  clientId?: string
  days: WorkoutDayFormData[]
}

export interface WorkoutDay {
  id: string
  name: string
  order: number
  exercises: WorkoutExercise[]
}

export interface WorkoutDayFormData {
  name: string
  order: number
  exercises: WorkoutExerciseFormData[]
}

export interface WorkoutExercise {
  id: string
  exerciseId: string
  exerciseName: string
  sets: number
  reps: number
  weight?: number
  restTime?: number
  notes?: string
  order: number
}

export interface WorkoutExerciseFormData {
  exerciseId: string
  sets: number
  reps: number
  weight?: number
  restTime?: number
  notes?: string
  order: number
}

export interface Progress {
  id: string
  clientId: string
  clientName?: string
  weight?: number
  bodyFat?: number
  chest?: number
  waist?: number
  hips?: number
  arm?: number
  thigh?: number
  notes?: string
  recordedAt: string
  createdAt: string
}

export interface ProgressFormData {
  weight?: number
  bodyFat?: number
  chest?: number
  waist?: number
  hips?: number
  arm?: number
  thigh?: number
  notes?: string
  recordedAt: string
}

export interface Payment {
  id: string
  clientId: string
  clientName?: string
  amount: number
  dueDate: string
  paidDate?: string
  status: PaymentStatus
  method?: PaymentMethod
  description?: string
  createdAt: string
  updatedAt: string
}

export interface PaymentFormData {
  clientId: string
  amount: number
  dueDate: string
  method?: PaymentMethod
  description?: string
}

export interface DashboardStats {
  totalClients: number
  activeClients: number
  todayWorkouts: number
  pendingPayments: number
  overduePayments: number
  recentProgress: Progress[]
  upcomingPayments: Payment[]
}

export interface PaginationParams {
  page?: number
  size?: number
  sort?: string
}

export interface ClientFilterParams extends PaginationParams {
  search?: string
  status?: ClientStatus
  goal?: GoalType
}

export interface WorkoutFilterParams extends PaginationParams {
  search?: string
  status?: WorkoutStatus
  clientId?: string
}

export interface ExerciseFilterParams extends PaginationParams {
  search?: string
  muscleGroup?: MuscleGroup
  equipment?: Equipment
}

export interface PaymentFilterParams extends PaginationParams {
  status?: PaymentStatus
  clientId?: string
  startDate?: string
  endDate?: string
}

// AI Feature Types

export interface GeneratePlanRequest {
  clientId?: string
  daysPerWeek: number
  focus?: string
  goal?: string
  equipment?: string
}

export interface ProgressAnalysisResponse {
  summary: string
  trends: {
    weight?: string
    measurements?: string
    adherence?: string
  }
  recommendations: string[]
}

export interface FormAnalysisResponse {
  exerciseName: string
  score: number
  checks: Array<{ item: string; passed: boolean }>
  verbalTips: string[]
  overallAssessment: string
}

export interface ChatbotRequest {
  clientId: string
  question: string
}

export interface ChatbotResponse {
  message: string
  intent: string
  suggestions: string[]
}

export interface ChurnAnalysisResponse {
  riskLevel: string
  score: number
  signals: Array<{ name: string; status: string; points: number }>
  summary: string
  recommendations: string[]
}
