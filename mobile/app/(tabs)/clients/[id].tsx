import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useClient } from '@/hooks/useClients';
import { useChurnAnalysis } from '@/hooks/useChurn';
import { formatDate, formatPhone } from '@/utils/format';
import { ClientStatus } from '@/types/client';

const statusLabels: Record<string, string> = {
  ACTIVE: 'Ativo',
  INACTIVE: 'Inativo',
  PAUSED: 'Pausado',
};

const goalLabels: Record<string, string> = {
  WEIGHT_LOSS: 'Perda de Peso',
  MUSCLE_GAIN: 'Ganho Muscular',
  MAINTENANCE: 'Manutenção',
  ENDURANCE: 'Resistência',
  STRENGTH: 'Força',
  GENERAL: 'Geral',
};

export default function ClientDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading } = useClient(id || '');
  const { data: churnData } = useChurnAnalysis(id || '');

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const client = data?.data;

  if (!client) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Cliente não encontrado</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{client.name.charAt(0).toUpperCase()}</Text>
        </View>
        <Text style={styles.name}>{client.name}</Text>
        <View style={[styles.statusBadge, { backgroundColor: client.status === ClientStatus.ACTIVE ? colors.success + '20' : colors.textSecondary + '20' }]}>
          <Text style={[styles.statusText, { color: client.status === ClientStatus.ACTIVE ? colors.success : colors.textSecondary }]}>
            {statusLabels[client.status] || client.status}
          </Text>
        </View>
      </View>

      <Card style={styles.section}>
        <Text style={styles.sectionTitle}>Informações</Text>
        <InfoRow label="Email" value={client.email} />
        {client.phone && <InfoRow label="Telefone" value={formatPhone(client.phone)} />}
        {client.birthDate && <InfoRow label="Data de Nascimento" value={formatDate(client.birthDate)} />}
        <InfoRow label="Objetivo" value={goalLabels[client.goal] || client.goal} />
        {client.height && <InfoRow label="Altura" value={`${client.height} cm`} />}
        {client.initialWeight && <InfoRow label="Peso Inicial" value={`${client.initialWeight} kg`} />}
        {client.currentWeight && <InfoRow label="Peso Atual" value={`${client.currentWeight} kg`} />}
        <InfoRow label="Cadastro" value={formatDate(client.createdAt)} />
      </Card>

      {client.observations && (
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Observações</Text>
          <Text style={styles.observations}>{client.observations}</Text>
        </Card>
      )}

      {churnData?.data && (
        <Card style={styles.section}>
          <Text style={styles.sectionTitle}>Risco de Evasão</Text>
          <View style={styles.churnHeader}>
            <View style={[styles.churnScore, {
              backgroundColor: churnData.data.riskLevel === 'CRITICAL' ? '#fee2e2' :
                churnData.data.riskLevel === 'HIGH' ? '#ffedd5' :
                churnData.data.riskLevel === 'MEDIUM' ? '#fef9c3' : '#dcfce7',
            }]}>
              <Text style={[styles.churnScoreText, {
                color: churnData.data.riskLevel === 'CRITICAL' ? '#dc2626' :
                  churnData.data.riskLevel === 'HIGH' ? '#ea580c' :
                  churnData.data.riskLevel === 'MEDIUM' ? '#ca8a04' : '#16a34a',
              }]}>{churnData.data.score}</Text>
            </View>
            <View style={styles.churnInfo}>
              <View style={[styles.churnBadge, {
                backgroundColor: churnData.data.riskLevel === 'CRITICAL' ? '#fee2e2' :
                  churnData.data.riskLevel === 'HIGH' ? '#ffedd5' :
                  churnData.data.riskLevel === 'MEDIUM' ? '#fef9c3' : '#dcfce7',
              }]}>
                <Text style={[styles.churnBadgeText, {
                  color: churnData.data.riskLevel === 'CRITICAL' ? '#dc2626' :
                    churnData.data.riskLevel === 'HIGH' ? '#ea580c' :
                    churnData.data.riskLevel === 'MEDIUM' ? '#ca8a04' : '#16a34a',
                }]}>{churnData.data.riskLevel}</Text>
              </View>
              <Text style={styles.churnSummary}>{churnData.data.summary}</Text>
            </View>
          </View>
          {churnData.data.recommendations?.length > 0 && (
            <View style={styles.churnRecs}>
              {churnData.data.recommendations.map((r: string, i: number) => (
                <Text key={i} style={styles.churnRec}>• {r}</Text>
              ))}
            </View>
          )}
        </Card>
      )}

      <View style={styles.actions}>
        <Button
          title="Editar Cliente"
          onPress={() => router.push(`/(tabs)/clients/edit/${client.id}`)}
        />
      </View>
    </ScrollView>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg, paddingBottom: spacing.xxl },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  errorText: { color: colors.textSecondary, fontSize: 16 },
  header: { alignItems: 'center', marginBottom: spacing.md },
  avatar: { width: 72, height: 72, borderRadius: 36, backgroundColor: colors.accent, justifyContent: 'center', alignItems: 'center', marginBottom: spacing.md },
  avatarText: { fontSize: 28, fontWeight: 'bold', color: '#fff' },
  name: { fontSize: 22, fontWeight: 'bold', color: colors.text },
  statusBadge: { paddingHorizontal: spacing.md, paddingVertical: spacing.xs, borderRadius: 12, marginTop: spacing.sm },
  statusText: { fontSize: 13, fontWeight: '600' },
  section: {},
  sectionTitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: spacing.md },
  infoRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.sm, borderBottomWidth: 1, borderBottomColor: colors.border },
  infoLabel: { fontSize: 14, color: colors.textSecondary },
  infoValue: { fontSize: 14, color: colors.text, fontWeight: '500', flex: 1, textAlign: 'right' },
  observations: { fontSize: 14, color: colors.text, lineHeight: 20 },
  actions: { gap: spacing.sm },
  churnHeader: { flexDirection: 'row', gap: spacing.md, alignItems: 'center' },
  churnScore: { width: 56, height: 56, borderRadius: 28, justifyContent: 'center', alignItems: 'center' },
  churnScoreText: { fontSize: 22, fontWeight: 'bold' },
  churnInfo: { flex: 1 },
  churnBadge: { paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: 8, alignSelf: 'flex-start', marginBottom: spacing.xs },
  churnBadgeText: { fontSize: 12, fontWeight: '700' },
  churnSummary: { fontSize: 13, color: colors.textSecondary, lineHeight: 18 },
  churnRecs: { marginTop: spacing.md, gap: spacing.xs },
  churnRec: { fontSize: 13, color: colors.textSecondary, lineHeight: 18 },
});
