import { View, Text, StyleSheet } from 'react-native';
import { Card } from './ui/Card';
import { colors, spacing } from '@/constants/theme';
import { Exercise } from '@/types/exercise';

interface ExerciseCardProps {
  exercise: Exercise;
}

export function ExerciseCard({ exercise }: ExerciseCardProps) {
  return (
    <Card style={styles.card}>
      <Text style={styles.name}>{exercise.name}</Text>
      <View style={styles.tags}>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{exercise.muscleGroup}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{exercise.equipment}</Text>
        </View>
        <View style={styles.tag}>
          <Text style={styles.tagText}>{exercise.difficulty}</Text>
        </View>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: {},
  name: { fontSize: 16, fontWeight: '600', color: colors.text, marginBottom: spacing.sm },
  tags: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.xs },
  tag: { backgroundColor: colors.primary, paddingHorizontal: spacing.sm, paddingVertical: 4, borderRadius: 8 },
  tagText: { fontSize: 11, color: colors.textSecondary },
});
