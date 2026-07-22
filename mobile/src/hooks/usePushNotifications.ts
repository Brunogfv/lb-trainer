import { useEffect, useState, useCallback } from 'react';
import { Platform } from 'react-native';
import * as Notifications from 'expo-notifications';
import Constants from 'expo-constants';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { notificationService } from '@/services/notification.service';
import { useAuthStore } from '@/stores/authStore';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
  }),
});

async function registerForPushNotificationsAsync() {
  const permission = await Notifications.getPermissionsAsync();
  const isGranted = 'granted' in permission ? (permission as { granted: boolean }).granted : false;

  if (!isGranted) {
    const result = await Notifications.requestPermissionsAsync();
    const granted = 'granted' in result ? (result as { granted: boolean }).granted : false;
    if (!granted) {
      return null;
    }
  }

  const projectId = Constants.expoConfig?.extra?.eas?.projectId;
  const tokenData = await Notifications.getExpoPushTokenAsync({
    projectId: projectId ?? undefined,
  });

  if (Platform.OS === 'android') {
    await Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return tokenData.data;
}

export function usePushNotifications() {
  const [expoPushToken, setExpoPushToken] = useState<string | null>(null);
  const token = useAuthStore((s) => s.token);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (!token) return;

    registerForPushNotificationsAsync().then(setExpoPushToken);

    const subscription = Notifications.addNotificationReceivedListener(() => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    });

    return () => subscription.remove();
  }, [token, queryClient]);

  const registerTokenMutation = useMutation({
    mutationFn: (pushToken: string) =>
      notificationService.registerToken({
        token: pushToken,
        platform: Platform.OS === 'ios' ? 'ios' : 'android',
      }),
  });

  useEffect(() => {
    if (expoPushToken && token) {
      registerTokenMutation.mutate(expoPushToken);
    }
  }, [expoPushToken, token]);

  return { expoPushToken };
}

export function useNotifications(unreadOnly = false) {
  const token = useAuthStore((s) => s.token);

  return useQuery({
    queryKey: ['notifications', { unreadOnly }],
    queryFn: async () => {
      const response = await notificationService.list(unreadOnly);
      return response.data.data;
    },
    enabled: !!token,
  });
}

export function useMarkNotificationRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (notificationId: string) => notificationService.markAsRead(notificationId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['notifications'] });
    },
  });
}

export function useSendNotification() {
  return useMutation({
    mutationFn: ({
      userId,
      title,
      message,
      type,
    }: {
      userId: string;
      title: string;
      message: string;
      type: import('@/types/notification').NotificationType;
    }) => notificationService.send(userId, title, message, type),
  });
}
