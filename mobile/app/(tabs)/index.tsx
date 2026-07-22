import { View, Text, StyleSheet, ScrollView, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, spacing } from '@/constants/theme';
import { useProfile } from '@/hooks/useAuth';
import { useWorkoutPlans } from '@/hooks/useWorkoutPlans';
import { formatDate } from '@/utils/format';

export default function DashboardScreen() {
  const { data: profile, isLoading: profileLoading } = useProfile();
  const { data: plans, isLoading: plansLoading } = useWorkoutPlans();

  if (profileLoading || plansLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const nextWorkout = plans?.data?.[0];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.greeting}>
        Olá, {profile?.data?.name || 'Usuário'}
      </Text>

      <Card style={styles.summaryCard}>
        <Text style={styles.cardTitle}>Resumo</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{plans?.data?.length || 0}</Text>
            <Text style={styles.statLabel}>Planos</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>0</Text>
            <Text style={styles.statLabel}>Treinos Hoje</Text>
          </View>
        </View>
      </Card>

      {nextWorkout && (
        <Card style={styles.workoutCard}>
          <Text style={styles.cardTitle}>Próximo Treino</Text>
          <Text style={styles.workoutName}>{nextWorkout.name}</Text>
          <Text style={styles.workoutDate}>{formatDate(nextWorkout.startDate)}</Text>
        </Card>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.lg },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  greeting: { fontSize: 24, fontWeight: 'bold', color: colors.text },
  summaryCard: {},
  cardTitle: { fontSize: 18, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  statsRow: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center' },
  statValue: { fontSize: 28, fontWeight: 'bold', color: colors.accent },
  statLabel: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.xs },
  workoutCard: {},
  workoutName: { fontSize: 16, fontWeight: '600', color: colors.text },
  workoutDate: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.xs },
});
