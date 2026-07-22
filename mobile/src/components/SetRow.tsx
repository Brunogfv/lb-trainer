import { View, Text, TextInput, StyleSheet } from 'react-native';
import { useState } from 'react';
import { Button } from './ui/Button';
import { colors, spacing, borderRadius } from '@/constants/theme';

interface SetRowProps {
  exerciseId: string;
  setsConfig: { sets: number; reps: number };
  onLogSet: (exerciseId: string, weight: number, reps: number) => void;
}

export function SetRow({ exerciseId, setsConfig, onLogSet }: SetRowProps) {
  const [weight, setWeight] = useState('');
  const [reps, setReps] = useState(String(setsConfig.reps));

  const handleLog = () => {
    const w = parseFloat(weight);
    const r = parseInt(reps, 10);
    if (isNaN(w) || isNaN(r)) return;
    onLogSet(exerciseId, w, r);
    setWeight('');
  };

  return (
    <View style={styles.container}>
      <View style={styles.inputRow}>
        <View style={styles.field}>
          <Text style={styles.label}>Peso (kg)</Text>
          <TextInput
            style={styles.input}
            value={weight}
            onChangeText={setWeight}
            keyboardType="decimal-pad"
            placeholder="0"
            placeholderTextColor={colors.textSecondary}
          />
        </View>
        <View style={styles.field}>
          <Text style={styles.label}>Repetições</Text>
          <TextInput
            style={styles.input}
            value={reps}
            onChangeText={setReps}
            keyboardType="number-pad"
            placeholder={String(setsConfig.reps)}
            placeholderTextColor={colors.textSecondary}
          />
        </View>
        <Button
          title="OK"
          onPress={handleLog}
          style={styles.logButton}
          disabled={!weight}
        />
      </View>
      <Text style={styles.hint}>
        {setsConfig.sets} séries de {setsConfig.reps} reps
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { gap: spacing.xs },
  inputRow: { flexDirection: 'row', alignItems: 'flex-end', gap: spacing.sm },
  field: { flex: 1 },
  label: { fontSize: 12, color: colors.textSecondary, marginBottom: 4 },
  input: {
    height: 40,
    backgroundColor: colors.background,
    borderRadius: borderRadius.sm,
    paddingHorizontal: spacing.sm,
    fontSize: 14,
    color: colors.text,
    borderWidth: 1,
    borderColor: colors.border,
  },
  logButton: { height: 40, paddingHorizontal: spacing.md },
  hint: { fontSize: 11, color: colors.textSecondary },
});
