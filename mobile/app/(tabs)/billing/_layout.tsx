import { Stack } from 'expo-router';
import { colors } from '@/constants/theme';

export default function BillingLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.text,
        headerTitleStyle: { fontWeight: '600' },
      }}
    >
      <Stack.Screen name="index" options={{ title: 'Financeiro' }} />
    </Stack>
  );
}
