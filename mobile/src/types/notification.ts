export enum NotificationType {
  WORKOUT_REMINDER = 'WORKOUT_REMINDER',
  PAYMENT_DUE = 'PAYMENT_DUE',
  PROGRESS_MILESTONE = 'PROGRESS_MILESTONE',
  SYSTEM = 'SYSTEM',
  WELCOME = 'WELCOME',
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface DeviceTokenRequest {
  token: string;
  platform: 'ios' | 'android';
}
