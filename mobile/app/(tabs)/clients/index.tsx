import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useClients } from '@/hooks/useClients';
import { Client, ClientStatus } from '@/types/client';
import { formatPhone } from '@/utils/format';

const statusLabels: Record<ClientStatus, string> = {
  [ClientStatus.ACTIVE]: 'Ativo',
  [ClientStatus.INACTIVE]: 'Inativo',
  [ClientStatus.PAUSED]: 'Pausado',
};

const statusColors: Record<ClientStatus, string> = {
  [ClientStatus.ACTIVE]: colors.success,
  [ClientStatus.INACTIVE]: colors.textSecondary,
  [ClientStatus.PAUSED]: colors.warning,
};

export default function ClientsScreen() {
  const router = useRouter();
  const { data, isLoading } = useClients();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const clients = data?.data?.content || [];

  const renderClient = ({ item }: { item: Client }) => (
    <Pressable onPress={() => router.push(`/(tabs)/clients/${item.id}`)}>
      <Card style={styles.clientCard}>
        <View style={styles.cardHeader}>
          <View style={styles.avatarSmall}>
            <Text style={styles.avatarText}>{item.name.charAt(0).toUpperCase()}</Text>
          </View>
          <View style={styles.cardInfo}>
            <Text style={styles.clientName}>{item.name}</Text>
            <Text style={styles.clientEmail}>{item.email}</Text>
            {item.phone && <Text style={styles.clientPhone}>{formatPhone(item.phone)}</Text>}
          </View>
          <View style={[styles.statusBadge, { backgroundColor: statusColors[item.status] + '20' }]}>
            <Text style={[styles.statusText, { color: statusColors[item.status] }]}>
              {statusLabels[item.status]}
            </Text>
          </View>
        </View>
      </Card>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={clients}
        keyExtractor={(item) => item.id}
        renderItem={renderClient}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum cliente encontrado.</Text>
        }
      />
      <View style={styles.fab}>
        <Button title="+ Novo Cliente" onPress={() => router.push('/(tabs)/clients/new')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  list: { padding: spacing.lg, gap: spacing.md, paddingBottom: 100 },
  clientCard: {},
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  avatarSmall: { width: 44, height: 44, borderRadius: 22, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center' },
  avatarText: { fontSize: 18, fontWeight: 'bold', color: '#fff' },
  cardInfo: { flex: 1 },
  clientName: { fontSize: 16, fontWeight: '600', color: colors.text },
  clientEmail: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  clientPhone: { fontSize: 13, color: colors.textSecondary, marginTop: 1 },
  statusBadge: { paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: 8 },
  statusText: { fontSize: 12, fontWeight: '600' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: spacing.xl },
  fab: { position: 'absolute', bottom: spacing.lg, left: spacing.lg, right: spacing.lg },
});
