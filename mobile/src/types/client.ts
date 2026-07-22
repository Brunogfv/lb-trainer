export enum ClientStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  PAUSED = 'PAUSED',
}

export enum GoalType {
  WEIGHT_LOSS = 'WEIGHT_LOSS',
  MUSCLE_GAIN = 'MUSCLE_GAIN',
  MAINTENANCE = 'MAINTENANCE',
  ENDURANCE = 'ENDURANCE',
  STRENGTH = 'STRENGTH',
  GENERAL = 'GENERAL',
}

export interface Client {
  id: string;
  name: string;
  email: string;
  phone?: string;
  status: ClientStatus;
  goal: GoalType;
  birthDate?: string;
  height?: number;
  initialWeight?: number;
  currentWeight?: number;
  observations?: string;
  trainerId: string;
  createdAt: string;
  updatedAt: string;
}

export interface ClientFormData {
  name: string;
  email: string;
  phone?: string;
  status: ClientStatus;
  goal: GoalType;
  birthDate?: string;
  height?: number;
  initialWeight?: number;
  observations?: string;
}
