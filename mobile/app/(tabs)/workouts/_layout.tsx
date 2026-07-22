import { Stack } from 'expo-router';
import { colors } from '@/constants/theme';

export default function WorkoutsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Meus Treinos' }} />
      <Stack.Screen name="[planId]" options={{ title: 'Plano' }} />
      <Stack.Screen name="session/[sessionId]" options={{ title: 'Treino Ativo' }} />
    </Stack>
  );
}
