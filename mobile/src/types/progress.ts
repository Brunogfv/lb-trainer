export interface Measurement {
  type: string;
  value: number;
  unit: string;
}

export interface ProgressRecord {
  id: string;
  clientId: string;
  date: string;
  weight: number;
  bodyFatPercentage?: number;
  measurements: Measurement[];
  notes?: string;
  createdAt?: string;
}
