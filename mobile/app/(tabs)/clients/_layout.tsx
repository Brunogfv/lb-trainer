import { Stack } from 'expo-router';
import { colors } from '@/constants/theme';

export default function ClientsLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Clientes' }} />
      <Stack.Screen name="[id]" options={{ title: 'Detalhes' }} />
      <Stack.Screen name="new" options={{ title: 'Novo Cliente' }} />
      <Stack.Screen name="edit/[id]" options={{ title: 'Editar Cliente' }} />
    </Stack>
  );
}
