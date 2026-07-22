import { View, Text, StyleSheet, FlatList, Alert, ActivityIndicator } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSessionDetail, useLogSet, useCompleteSession } from '@/hooks/useWorkoutPlans';
import { SetRow } from '@/components/SetRow';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useWorkoutSessionStore } from '@/stores/workoutSessionStore';
import { ExerciseSet } from '@/types/workout';

export default function SessionScreen() {
  const { sessionId } = useLocalSearchParams<{ sessionId: string }>();
  const router = useRouter();
  const { data, isLoading } = useSessionDetail(sessionId);
  const logSetMut = useLogSet();
  const completeMut = useCompleteSession();

  const { sets, addSet, clearSession } = useWorkoutSessionStore();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const session = data?.data;

  if (!session) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>Sessão não encontrada</Text>
      </View>
    );
  }

  const handleLogSet = (exerciseId: string, weight: number, reps: number) => {
    logSetMut.mutate(
      { sessionId: session.id, data: { exerciseSet: { exerciseId, weight, reps, setNumber: sets.length + 1 } } },
      {
        onSuccess: () => {
          addSet({ exerciseId, weight, reps, setNumber: sets.length + 1, completed: true });
        },
      }
    );
  };

  const handleComplete = () => {
    completeMut.mutate(session.id, {
      onSuccess: () => {
        clearSession();
        Alert.alert('Treino finalizado!', 'Bom trabalho!');
        router.back();
      },
    });
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={session.workoutDay?.exercises || []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <Text style={styles.headerText}>
            {session.workoutDay?.name || 'Treino'}
          </Text>
        }
        renderItem={({ item: ex }) => (
          <View style={styles.exerciseBlock}>
            <Text style={styles.exerciseName}>{ex.exercise?.name}</Text>
            <SetRow
              exerciseId={ex.id}
              setsConfig={{ sets: ex.sets, reps: ex.reps }}
              onLogSet={handleLogSet}
            />
          </View>
        )}
        ListFooterComponent={
          <Button title="Finalizar Treino" onPress={handleComplete} loading={completeMut.isPending} style={styles.completeButton} />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  errorText: { fontSize: 16, color: colors.textSecondary },
  list: { padding: spacing.lg, gap: spacing.lg },
  headerText: { fontSize: 22, fontWeight: 'bold', color: colors.text, textAlign: 'center', marginBottom: spacing.md },
  exerciseBlock: { gap: spacing.sm },
  exerciseName: { fontSize: 16, fontWeight: '600', color: colors.text },
  completeButton: { marginTop: spacing.lg },
});
