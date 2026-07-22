import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, spacing } from '@/constants/theme';
import { useExercises } from '@/hooks/useExercises';
import { Exercise, MuscleGroup, Difficulty } from '@/types/exercise';
import { Picker } from '@/components/ui/Picker';

const muscleGroupOptions = [
  { label: 'Todos', value: '' },
  { label: 'Peito', value: MuscleGroup.CHEST },
  { label: 'Costas', value: MuscleGroup.BACK },
  { label: 'Ombros', value: MuscleGroup.SHOULDERS },
  { label: 'Bíceps', value: MuscleGroup.BICEPS },
  { label: 'Tríceps', value: MuscleGroup.TRICEPS },
  { label: 'Pernas', value: MuscleGroup.LEGS },
  { label: 'Glúteos', value: MuscleGroup.GLUTES },
  { label: 'Abdômen', value: MuscleGroup.ABS },
  { label: 'Cardio', value: MuscleGroup.CARDIO },
  { label: 'Corpo Inteiro', value: MuscleGroup.FULL_BODY },
];

const difficultyColors: Record<string, string> = {
  BEGINNER: colors.success,
  INTERMEDIATE: colors.warning,
  ADVANCED: colors.error,
};

const difficultyLabels: Record<string, string> = {
  BEGINNER: 'Iniciante',
  INTERMEDIATE: 'Intermediário',
  ADVANCED: 'Avançado',
};

const equipmentLabels: Record<string, string> = {
  BARBELL: 'Barra',
  DUMBBELL: 'Halteres',
  KETTLEBELL: 'Kettlebell',
  MACHINE: 'Máquina',
  CABLE: 'Cabo',
  BODYWEIGHT: 'Peso Corporal',
  BAND: 'Elástico',
  OTHER: 'Outro',
};

export default function ExercisesScreen() {
  const [muscleFilter, setMuscleFilter] = useState('');
  const { data, isLoading } = useExercises(muscleFilter ? { muscleGroup: muscleFilter } : undefined);

  const exercises = (data?.data || []) as Exercise[];

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const renderExercise = ({ item }: { item: Exercise }) => (
    <Card style={styles.exerciseCard}>
      <View style={styles.cardHeader}>
        <Text style={styles.exerciseName}>{item.name}</Text>
        <View style={[styles.difficultyBadge, { backgroundColor: (difficultyColors[item.difficulty] || colors.textSecondary) + '20' }]}>
          <Text style={[styles.difficultyText, { color: difficultyColors[item.difficulty] || colors.textSecondary }]}>
            {difficultyLabels[item.difficulty] || item.difficulty}
          </Text>
        </View>
      </View>
      {item.description && <Text style={styles.exerciseDesc}>{item.description}</Text>}
      <View style={styles.tags}>
        <Text style={styles.tag}>{item.muscleGroup}</Text>
        <Text style={styles.tag}>{equipmentLabels[item.equipment] || item.equipment}</Text>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <View style={styles.filterBar}>
        <Picker
          options={muscleGroupOptions}
          selectedValue={muscleFilter}
          onSelect={setMuscleFilter}
          placeholder="Filtrar por grupo muscular"
        />
      </View>
      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={renderExercise}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum exercício encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  filterBar: { paddingHorizontal: spacing.lg, paddingTop: spacing.md },
  list: { padding: spacing.lg, gap: spacing.md },
  exerciseCard: {},
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  exerciseName: { fontSize: 16, fontWeight: '600', color: colors.text, flex: 1 },
  difficultyBadge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: 8, marginLeft: spacing.sm },
  difficultyText: { fontSize: 11, fontWeight: '600' },
  exerciseDesc: { fontSize: 13, color: colors.textSecondary, marginTop: spacing.xs },
  tags: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  tag: { fontSize: 12, color: colors.accent, backgroundColor: colors.accent + '15', paddingHorizontal: spacing.sm, paddingVertical: 2, borderRadius: 6, overflow: 'hidden' },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: spacing.xl },
});
