import { useState } from 'react';
import { View, Text, StyleSheet, FlatList, ActivityIndicator, Pressable, Modal, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useWorkoutPlans, useGeneratePlan } from '@/hooks/useWorkoutPlans';
import { WorkoutPlan } from '@/types/workout';
import { formatDate } from '@/utils/format';

export default function WorkoutPlansScreen() {
  const router = useRouter();
  const { data, isLoading } = useWorkoutPlans();
  const { mutate: generatePlan, isPending: isGenerating } = useGeneratePlan();
  const [showGenerate, setShowGenerate] = useState(false);
  const [generateDays, setGenerateDays] = useState('4');
  const [generateFocus, setGenerateFocus] = useState('');

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const plans = data?.data || [];

  function handleGenerate() {
    generatePlan(
      { daysPerWeek: parseInt(generateDays, 10) || 4, focus: generateFocus || undefined },
      {
        onSuccess: () => {
          setShowGenerate(false);
          setGenerateDays('4');
          setGenerateFocus('');
        },
      }
    );
  }

  const renderPlan = ({ item }: { item: WorkoutPlan }) => (
    <Pressable onPress={() => router.push(`/(tabs)/workouts/${item.id}`)}>
      <Card style={styles.planCard}>
        <Text style={styles.planName}>{item.name}</Text>
        {item.description && <Text style={styles.planDesc}>{item.description}</Text>}
        <Text style={styles.planMeta}>{item.days?.length || 0} dias · Início: {formatDate(item.startDate)}</Text>
      </Card>
    </Pressable>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerActions}>
        <Button title="Gerar com IA" onPress={() => setShowGenerate(true)} />
      </View>
      <FlatList
        data={plans}
        keyExtractor={(item) => String(item.id)}
        renderItem={renderPlan}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum plano de treino encontrado.</Text>
        }
      />

      <Modal visible={showGenerate} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Gerar Plano com IA</Text>
            <Text style={styles.modalLabel}>Dias por semana</Text>
            <TextInput
              style={styles.modalInput}
              value={generateDays}
              onChangeText={setGenerateDays}
              keyboardType="number-pad"
              placeholder="4"
            />
            <Text style={styles.modalLabel}>Foco (opcional)</Text>
            <TextInput
              style={styles.modalInput}
              value={generateFocus}
              onChangeText={setGenerateFocus}
              placeholder="Ex: hipertrofia, força..."
            />
            <View style={styles.modalActions}>
              <Pressable onPress={() => setShowGenerate(false)} style={styles.modalCancel}>
                <Text style={styles.modalCancelText}>Cancelar</Text>
              </Pressable>
              <Pressable onPress={handleGenerate} style={styles.modalConfirm} disabled={isGenerating}>
                {isGenerating ? (
                  <ActivityIndicator size="small" color="#fff" />
                ) : (
                  <Text style={styles.modalConfirmText}>Gerar</Text>
                )}
              </Pressable>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  list: { padding: spacing.lg, gap: spacing.md },
  planCard: {},
  planName: { fontSize: 18, fontWeight: '600', color: colors.text },
  planDesc: { fontSize: 14, color: colors.textSecondary, marginTop: spacing.xs },
  planMeta: { fontSize: 12, color: colors.textSecondary, marginTop: spacing.sm },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: spacing.xl },
  headerActions: { padding: spacing.md, paddingBottom: 0 },
  modalOverlay: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: 'rgba(0,0,0,0.5)' },
  modalContent: { backgroundColor: colors.surface, borderRadius: 16, padding: spacing.lg, width: '85%', maxWidth: 400 },
  modalTitle: { fontSize: 20, fontWeight: '600', color: colors.text, marginBottom: spacing.lg, textAlign: 'center' },
  modalLabel: { fontSize: 14, color: colors.textSecondary, marginBottom: spacing.xs },
  modalInput: { backgroundColor: colors.background, borderRadius: 8, padding: spacing.sm, fontSize: 16, color: colors.text, borderWidth: 1, borderColor: colors.border, marginBottom: spacing.md },
  modalActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: spacing.sm, marginTop: spacing.md },
  modalCancel: { paddingVertical: spacing.sm, paddingHorizontal: spacing.lg },
  modalCancelText: { fontSize: 16, color: colors.textSecondary },
  modalConfirm: { backgroundColor: colors.accent, paddingVertical: spacing.sm, paddingHorizontal: spacing.lg, borderRadius: 8 },
  modalConfirmText: { color: '#fff', fontWeight: '600', fontSize: 16 },
});
