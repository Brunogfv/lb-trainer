import { useState, useEffect } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useClient, useUpdateClient } from '@/hooks/useClients';
import { ClientStatus, GoalType } from '@/types/client';
import { Picker } from '@/components/ui/Picker';

const statusOptions = [
  { label: 'Ativo', value: ClientStatus.ACTIVE },
  { label: 'Inativo', value: ClientStatus.INACTIVE },
  { label: 'Pausado', value: ClientStatus.PAUSED },
];

const goalOptions = [
  { label: 'Ganho Muscular', value: GoalType.MUSCLE_GAIN },
  { label: 'Perda de Peso', value: GoalType.WEIGHT_LOSS },
  { label: 'Manutenção', value: GoalType.MAINTENANCE },
  { label: 'Resistência', value: GoalType.ENDURANCE },
  { label: 'Força', value: GoalType.STRENGTH },
  { label: 'Geral', value: GoalType.GENERAL },
];

export default function EditClientScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { data, isLoading } = useClient(id || '');
  const updateClient = useUpdateClient();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<ClientStatus>(ClientStatus.ACTIVE);
  const [goal, setGoal] = useState<GoalType>(GoalType.GENERAL);
  const [observations, setObservations] = useState('');

  useEffect(() => {
    if (data?.data) {
      setName(data.data.name);
      setEmail(data.data.email);
      setPhone(data.data.phone || '');
      setStatus(data.data.status);
      setGoal(data.data.goal);
      setObservations(data.data.observations || '');
    }
  }, [data]);

  const handleSubmit = async () => {
    if (!name || !email) {
      Alert.alert('Erro', 'Nome e email são obrigatórios');
      return;
    }

    try {
      await updateClient.mutateAsync({
        id: id!,
        data: { name, email, phone: phone || undefined, status, goal, observations: observations || undefined },
      });
      router.back();
    } catch {
      Alert.alert('Erro', 'Não foi possível atualizar o cliente');
    }
  };

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Carregando...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Editar Cliente</Text>

      <Input label="Nome *" value={name} onChangeText={setName} placeholder="Nome completo" />
      <Input label="Email *" value={email} onChangeText={setEmail} placeholder="email@exemplo.com" keyboardType="email-address" autoCapitalize="none" />
      <Input label="Telefone" value={phone} onChangeText={setPhone} placeholder="(11) 99999-9999" keyboardType="phone-pad" />

      <Text style={styles.fieldLabel}>Status</Text>
      <Picker options={statusOptions} selectedValue={status} onSelect={setStatus} />

      <Text style={styles.fieldLabel}>Objetivo</Text>
      <Picker options={goalOptions} selectedValue={goal} onSelect={setGoal} />

      <Input label="Observações" value={observations} onChangeText={setObservations} placeholder="Observações relevantes" multiline numberOfLines={3} />

      <Button
        title="Salvar"
        onPress={handleSubmit}
        loading={updateClient.isPending}
        style={styles.submitButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  loadingText: { color: colors.textSecondary, fontSize: 16 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: spacing.sm },
  fieldLabel: { fontSize: 14, color: colors.textSecondary, fontWeight: '500', marginTop: spacing.xs },
  submitButton: { marginTop: spacing.lg },
});
