import { View, Text, StyleSheet, KeyboardAvoidingView, Platform, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { colors, spacing } from '@/constants/theme';
import { useRegister } from '@/hooks/useAuth';

const registerSchema = z.object({
  name: z.string().min(2, 'Nome deve ter no mínimo 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Mínimo 6 caracteres'),
  confirmPassword: z.string().min(6),
  role: z.enum(['TRAINER', 'CLIENT']),
  cref: z.string().optional(),
}).refine((d) => d.password === d.confirmPassword, {
  message: 'Senhas não conferem',
  path: ['confirmPassword'],
}).refine((d) => {
  if (d.role === 'TRAINER') return !!d.cref && d.cref.length >= 4;
  return true;
}, {
  message: 'CREF é obrigatório para personal trainers',
  path: ['cref'],
});

type RegisterForm = z.infer<typeof registerSchema>;

export default function RegisterScreen() {
  const router = useRouter();
  const registerMutation = useRegister();

  const { control, handleSubmit, watch, formState: { errors } } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: '', email: '', password: '', confirmPassword: '', role: 'CLIENT' },
  });

  const selectedRole = watch('role');

  const onSubmit = (data: RegisterForm) => {
    const { confirmPassword, ...payload } = data;
    registerMutation.mutate(payload as any, {
      onSuccess: () => {
        Alert.alert('Sucesso', 'Conta criada! Faça login.', [
          { text: 'OK', onPress: () => router.replace('/(auth)/login') },
        ]);
      },
      onError: (err: any) => {
        Alert.alert('Erro', err?.response?.data?.message || 'Falha ao cadastrar');
      },
    });
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={styles.header}>
        <Text style={styles.title}>Criar Conta</Text>
        <Text style={styles.subtitle}>Preencha os dados abaixo</Text>
      </View>

      <View style={styles.form}>
        <Controller
          control={control}
          name="name"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input label="Nome" placeholder="Seu nome" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.name?.message} />
          )}
        />
        <Controller
          control={control}
          name="email"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input label="Email" placeholder="seu@email.com" keyboardType="email-address" autoCapitalize="none" onBlur={onBlur} onChangeText={onChange} value={value} error={errors.email?.message} />
          )}
        />
        <Controller
          control={control}
          name="password"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input label="Senha" placeholder="Mínimo 6 caracteres" secureTextEntry onBlur={onBlur} onChangeText={onChange} value={value} error={errors.password?.message} />
          )}
        />
        <Controller
          control={control}
          name="confirmPassword"
          render={({ field: { onChange, onBlur, value } }) => (
            <Input label="Confirmar Senha" placeholder="Repita a senha" secureTextEntry onBlur={onBlur} onChangeText={onChange} value={value} error={errors.confirmPassword?.message} />
          )}
        />
        {selectedRole === 'TRAINER' && (
          <Controller
            control={control}
            name="cref"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="CREF (Registro Profissional)"
                placeholder="Ex: 12345-G/SP"
                autoCapitalize="characters"
                onBlur={onBlur}
                onChangeText={onChange}
                value={value ?? ''}
                error={errors.cref?.message}
              />
            )}
          />
        )}

        <Controller
          control={control}
          name="role"
          render={({ field: { onChange, value } }) => (
            <View style={styles.roleContainer}>
              <Text style={styles.label}>Tipo de conta</Text>
              <View style={styles.roleRow}>
                <Button title="Aluno" variant={value === 'CLIENT' ? 'primary' : 'outline'} onPress={() => onChange('CLIENT')} style={styles.roleButton} />
                <Button title="Personal" variant={value === 'TRAINER' ? 'primary' : 'outline'} onPress={() => onChange('TRAINER')} style={styles.roleButton} />
              </View>
              {errors.role && <Text style={styles.error}>{errors.role.message}</Text>}
            </View>
          )}
        />

        <Button title="Cadastrar" onPress={handleSubmit(onSubmit)} loading={registerMutation.isPending} style={styles.submitButton} />
        <Button title="Voltar" onPress={() => router.back()} variant="outline" />
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, justifyContent: 'center', padding: spacing.lg },
  header: { alignItems: 'center', marginBottom: spacing.xl },
  title: { fontSize: 28, fontWeight: 'bold', color: colors.text },
  subtitle: { fontSize: 16, color: colors.textSecondary, marginTop: spacing.xs },
  form: { gap: spacing.md },
  submitButton: { marginTop: spacing.md },
  roleContainer: { gap: spacing.xs },
  label: { fontSize: 14, color: colors.textSecondary, marginBottom: spacing.xs },
  roleRow: { flexDirection: 'row', gap: spacing.sm },
  roleButton: { flex: 1 },
  error: { fontSize: 12, color: colors.error },
});
