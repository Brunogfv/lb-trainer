import api from './api';
import { ENDPOINTS } from '@/constants/api';
import { ApiResponse } from '@/types/api';
import { Notification, NotificationType, DeviceTokenRequest } from '@/types/notification';

export const notificationService = {
  async list(unreadOnly = false) {
    return api.get<ApiResponse<Notification[]>>(ENDPOINTS.NOTIFICATIONS.LIST, {
      params: { unreadOnly },
    });
  },

  async markAsRead(id: string) {
    return api.put<ApiResponse<null>>(ENDPOINTS.NOTIFICATIONS.MARK_READ(id));
  },

  async send(userId: string, title: string, message: string, type: NotificationType) {
    return api.post<ApiResponse<null>>(ENDPOINTS.NOTIFICATIONS.SEND, null, {
      params: { userId, title, message, type },
    });
  },

  async registerToken(data: DeviceTokenRequest) {
    return api.post<ApiResponse<null>>(ENDPOINTS.NOTIFICATIONS.DEVICE_TOKEN, data);
  },
};
