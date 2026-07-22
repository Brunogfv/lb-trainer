import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useWorkoutPlanDetail, useStartSession } from '@/hooks/useWorkoutPlans';
import { WorkoutDay } from '@/types/workout';

export default function PlanDetailScreen() {
  const { planId } = useLocalSearchParams<{ planId: string }>();
  const router = useRouter();
  const { data, isLoading } = useWorkoutPlanDetail(planId);
  const startSessionMut = useStartSession();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const plan = data?.data;

  if (!plan) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Plano não encontrado</Text>
      </View>
    );
  }

  const handleStartDay = (dayId: string) => {
    startSessionMut.mutate(dayId, {
      onSuccess: (res) => {
        router.push(`/(tabs)/workouts/session/${res.data.data.id}`);
      },
    });
  };

  const renderDay = ({ item }: { item: WorkoutDay }) => (
    <Card style={styles.dayCard}>
      <View style={styles.dayHeader}>
        <Text style={styles.dayName}>{item.name}</Text>
        <Text style={styles.dayOrder}>Dia {item.order}</Text>
      </View>
      <Text style={styles.dayExercises}>{item.exercises?.length || 0} exercícios</Text>
      {item.exercises?.map((ex) => (
        <View key={ex.id} style={styles.exerciseRow}>
          <Text style={styles.exerciseName}>{ex.exercise?.name || `Exercício #${ex.exerciseId}`}</Text>
          <Text style={styles.exerciseSets}>{ex.sets}x {ex.reps} reps</Text>
        </View>
      ))}
      <Button
        title="Iniciar Treino"
        onPress={() => handleStartDay(item.id)}
        style={styles.startButton}
        loading={startSessionMut.isPending}
      />
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={plan.days}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderDay}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.planName}>{plan.name}</Text>
            {plan.description && <Text style={styles.planDesc}>{plan.description}</Text>}
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  errorText: { fontSize: 16, color: colors.textSecondary },
  list: { padding: spacing.lg, gap: spacing.md },
  header: { marginBottom: spacing.md },
  planName: { fontSize: 24, fontWeight: 'bold', color: colors.text },
  planDesc: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.xs },
  dayCard: {},
  dayHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  dayName: { fontSize: 16, fontWeight: '600', color: colors.text },
  dayOrder: { fontSize: 12, color: colors.textSecondary },
  dayExercises: { fontSize: 13, color: colors.textSecondary, marginTop: spacing.xs, marginBottom: spacing.sm },
  exerciseRow: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs },
  exerciseName: { fontSize: 14, color: colors.text },
  exerciseSets: { fontSize: 14, color: colors.accent },
  startButton: { marginTop: spacing.sm },
});
