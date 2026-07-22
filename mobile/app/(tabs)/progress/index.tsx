import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, spacing } from '@/constants/theme';
import { useProgressTimeline, useProgressAnalysis } from '@/hooks/useProgress';
import { useProfile } from '@/hooks/useAuth';
import { formatDate, formatWeight } from '@/utils/format';
import { ProgressRecord } from '@/types/progress';

export default function ProgressScreen() {
  const { data: profile } = useProfile();
  const clientId = profile?.data?.id;
  const { data: progressData, isLoading } = useProgressTimeline(clientId);
  const { data: analysisData } = useProgressAnalysis(clientId || '');

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const records = progressData?.data || [];
  const analysis = analysisData?.data;
  const latestWeight = records.length > 0 ? records[records.length - 1].weight : null;

  const renderRecord = ({ item }: { item: ProgressRecord }) => (
    <Card style={styles.recordCard}>
      <Text style={styles.recordDate}>{formatDate(item.date)}</Text>
      <View style={styles.recordRow}>
        <Text style={styles.recordLabel}>Peso</Text>
        <Text style={styles.recordValue}>{formatWeight(item.weight)}</Text>
      </View>
      {item.measurements && item.measurements.length > 0 && (
        <View style={styles.measurements}>
          {item.measurements.map((m, i) => (
            <Text key={i} style={styles.measurement}>
              {m.type}: {m.value}{m.unit}
            </Text>
          ))}
        </View>
      )}
      {item.notes && <Text style={styles.notes}>{item.notes}</Text>}
    </Card>
  );

  return (
    <View style={styles.container}>
      {latestWeight && (
        <Card style={styles.currentCard}>
          <Text style={styles.currentLabel}>Peso Atual</Text>
          <Text style={styles.currentValue}>{formatWeight(latestWeight)}</Text>
        </Card>
      )}

      {analysis && (
        <Card style={styles.analysisCard}>
          <Text style={styles.analysisTitle}>Análise de Progresso</Text>
          <Text style={styles.analysisSummary}>{analysis.summary}</Text>
          <View style={styles.analysisTrends}>
            {analysis.trends?.weight && (
              <View style={styles.trendItem}>
                <Text style={styles.trendLabel}>Peso</Text>
                <Text style={styles.trendValue}>{analysis.trends.weight}</Text>
              </View>
            )}
            {analysis.trends?.adherence && (
              <View style={styles.trendItem}>
                <Text style={styles.trendLabel}>Adesão</Text>
                <Text style={styles.trendValue}>{analysis.trends.adherence}</Text>
              </View>
            )}
          </View>
          {analysis.recommendations?.length > 0 && (
            <View style={styles.recsContainer}>
              <Text style={styles.recsTitle}>Recomendações</Text>
              {analysis.recommendations.map((r: string, i: number) => (
                <Text key={i} style={styles.rec}>• {r}</Text>
              ))}
            </View>
          )}
        </Card>
      )}

      <FlatList
        data={records}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderRecord}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum registro de progresso ainda.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  list: { padding: spacing.lg, gap: spacing.md },
  currentCard: { alignItems: 'center', paddingVertical: spacing.lg },
  currentLabel: { fontSize: 14, color: colors.textSecondary },
  currentValue: { fontSize: 36, fontWeight: 'bold', color: colors.accent, marginTop: spacing.xs },
  recordCard: {},
  recordDate: { fontSize: 14, color: colors.textSecondary, marginBottom: spacing.sm },
  recordRow: { flexDirection: 'row', justifyContent: 'space-between' },
  recordLabel: { fontSize: 16, color: colors.text },
  recordValue: { fontSize: 16, fontWeight: '600', color: colors.accent },
  measurements: { marginTop: spacing.sm, gap: spacing.xs },
  measurement: { fontSize: 13, color: colors.textSecondary },
  notes: { fontSize: 13, color: colors.textSecondary, marginTop: spacing.xs, fontStyle: 'italic' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: spacing.xl },
  analysisCard: { margin: spacing.lg, marginBottom: 0 },
  analysisTitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  analysisSummary: { fontSize: 14, color: colors.textSecondary, lineHeight: 20, marginBottom: spacing.md },
  analysisTrends: { flexDirection: 'row', gap: spacing.sm, marginBottom: spacing.md },
  trendItem: { flex: 1, backgroundColor: colors.background, padding: spacing.sm, borderRadius: 8 },
  trendLabel: { fontSize: 12, color: colors.textSecondary, marginBottom: 2 },
  trendValue: { fontSize: 14, fontWeight: '600', color: colors.text },
  recsContainer: { gap: spacing.xs },
  recsTitle: { fontSize: 13, fontWeight: '600', color: colors.text, marginBottom: spacing.xs },
  rec: { fontSize: 13, color: colors.textSecondary, lineHeight: 18 },
});
