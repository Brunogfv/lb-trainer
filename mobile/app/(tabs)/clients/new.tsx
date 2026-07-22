import { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { colors, spacing } from '@/constants/theme';
import { useCreateClient } from '@/hooks/useClients';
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

export default function NewClientScreen() {
  const router = useRouter();
  const createClient = useCreateClient();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [status, setStatus] = useState<ClientStatus>(ClientStatus.ACTIVE);
  const [goal, setGoal] = useState<GoalType>(GoalType.GENERAL);
  const [height, setHeight] = useState('');
  const [initialWeight, setInitialWeight] = useState('');
  const [observations, setObservations] = useState('');

  const handleSubmit = async () => {
    if (!name || !email) {
      Alert.alert('Erro', 'Nome e email são obrigatórios');
      return;
    }

    try {
      await createClient.mutateAsync({
        name,
        email,
        phone: phone || undefined,
        status,
        goal,
        height: height ? Number(height) : undefined,
        initialWeight: initialWeight ? Number(initialWeight) : undefined,
        observations: observations || undefined,
      });
      router.back();
    } catch {
      Alert.alert('Erro', 'Não foi possível criar o cliente');
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.sectionTitle}>Dados do Cliente</Text>

      <Input label="Nome *" value={name} onChangeText={setName} placeholder="Nome completo" />
      <Input label="Email *" value={email} onChangeText={setEmail} placeholder="email@exemplo.com" keyboardType="email-address" autoCapitalize="none" />
      <Input label="Telefone" value={phone} onChangeText={setPhone} placeholder="(11) 99999-9999" keyboardType="phone-pad" />

      <Text style={styles.fieldLabel}>Status</Text>
      <Picker
        options={statusOptions}
        selectedValue={status}
        onSelect={setStatus}
      />

      <Text style={styles.fieldLabel}>Objetivo</Text>
      <Picker
        options={goalOptions}
        selectedValue={goal}
        onSelect={setGoal}
      />

      <Input label="Altura (cm)" value={height} onChangeText={setHeight} placeholder="175" keyboardType="numeric" />
      <Input label="Peso Inicial (kg)" value={initialWeight} onChangeText={setInitialWeight} placeholder="80" keyboardType="numeric" />
      <Input label="Observações" value={observations} onChangeText={setObservations} placeholder="Observações relevantes" multiline numberOfLines={3} />

      <Button
        title="Salvar"
        onPress={handleSubmit}
        loading={createClient.isPending}
        style={styles.submitButton}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.lg, gap: spacing.md, paddingBottom: spacing.xxl },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: colors.text, marginBottom: spacing.sm },
  fieldLabel: { fontSize: 14, color: colors.textSecondary, fontWeight: '500', marginTop: spacing.xs },
  submitButton: { marginTop: spacing.lg },
});
