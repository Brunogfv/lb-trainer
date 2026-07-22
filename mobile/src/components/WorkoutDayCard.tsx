import { View, Text, StyleSheet } from 'react-native';
import { Card } from './ui/Card';
import { colors, spacing } from '@/constants/theme';
import { WorkoutDay } from '@/types/workout';

interface WorkoutDayCardProps {
  day: WorkoutDay;
}

export function WorkoutDayCard({ day }: WorkoutDayCardProps) {
  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.dayName}>{day.name}</Text>
        <Text style={styles.dayOrder}>Dia {day.order}</Text>
      </View>
      {day.exercises?.map((ex) => (
        <View key={ex.id} style={styles.exercise}>
          <Text style={styles.exerciseName}>
            {ex.exercise?.name || `Exercício #${ex.exerciseId}`}
          </Text>
          <Text style={styles.exerciseSets}>
            {ex.sets}x {ex.reps}
            {ex.restSeconds ? ` · ${ex.restSeconds}s` : ''}
          </Text>
        </View>
      ))}
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {},
  header: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: spacing.sm },
  dayName: { fontSize: 16, fontWeight: '600', color: colors.text },
  dayOrder: { fontSize: 13, color: colors.textSecondary },
  exercise: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: spacing.xs },
  exerciseName: { fontSize: 14, color: colors.text, flex: 1 },
  exerciseSets: { fontSize: 13, color: colors.accent, marginLeft: spacing.sm },
});
