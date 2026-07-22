import { View, Text, StyleSheet, FlatList, ActivityIndicator } from 'react-native';
import { Card } from '@/components/ui/Card';
import { colors, spacing } from '@/constants/theme';
import { useQuery } from '@tanstack/react-query';
import { paymentService } from '@/services/payment.service';
import { Payment, PaymentStatus } from '@/types/payment';
import { formatDate } from '@/utils/format';

const statusLabels: Record<string, string> = {
  PENDING: 'Pendente',
  PAID: 'Pago',
  OVERDUE: 'Vencido',
  CANCELLED: 'Cancelado',
  REFUNDED: 'Reembolsado',
};

const statusColors: Record<string, string> = {
  PENDING: colors.warning,
  PAID: colors.success,
  OVERDUE: colors.error,
  CANCELLED: colors.textSecondary,
  REFUNDED: colors.info,
};

const methodLabels: Record<string, string> = {
  PIX: 'PIX',
  CREDIT_CARD: 'Cartão de Crédito',
  DEBIT_CARD: 'Cartão de Débito',
  CASH: 'Dinheiro',
  BANK_TRANSFER: 'Transferência',
};

function usePayments() {
  return useQuery({
    queryKey: ['payments'],
    queryFn: () => paymentService.list().then((r) => r.data),
  });
}

function formatCurrency(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export default function BillingScreen() {
  const { data, isLoading } = usePayments();

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.accent} />
      </View>
    );
  }

  const payments = data?.data?.content || [];

  const renderPayment = ({ item }: { item: Payment }) => (
    <Card style={styles.paymentCard}>
      <View style={styles.cardRow}>
        <View style={styles.cardInfo}>
          <Text style={styles.clientName}>{item.clientName || 'Cliente'}</Text>
          <Text style={styles.paymentDesc}>{item.description || formatCurrency(item.amount)}</Text>
          <Text style={styles.paymentDate}>Vencimento: {formatDate(item.dueDate)}</Text>
          {item.paidDate && <Text style={styles.paymentDate}>Pago em: {formatDate(item.paidDate)}</Text>}
        </View>
        <View style={styles.cardRight}>
          <Text style={styles.amount}>{formatCurrency(item.amount)}</Text>
          <View style={[styles.statusBadge, { backgroundColor: (statusColors[item.status] || colors.textSecondary) + '20' }]}>
            <Text style={[styles.statusText, { color: statusColors[item.status] || colors.textSecondary }]}>
              {statusLabels[item.status] || item.status}
            </Text>
          </View>
          <Text style={styles.method}>{methodLabels[item.paymentMethod] || item.paymentMethod}</Text>
        </View>
      </View>
    </Card>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={payments}
        keyExtractor={(item) => item.id}
        renderItem={renderPayment}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <Text style={styles.empty}>Nenhum pagamento encontrado.</Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background },
  list: { padding: spacing.lg, gap: spacing.md },
  paymentCard: {},
  cardRow: { flexDirection: 'row', justifyContent: 'space-between' },
  cardInfo: { flex: 1 },
  clientName: { fontSize: 16, fontWeight: '600', color: colors.text },
  paymentDesc: { fontSize: 13, color: colors.textSecondary, marginTop: 2 },
  paymentDate: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
  cardRight: { alignItems: 'flex-end', gap: spacing.xs },
  amount: { fontSize: 18, fontWeight: 'bold', color: colors.text },
  statusBadge: { paddingHorizontal: spacing.sm, paddingVertical: 3, borderRadius: 8 },
  statusText: { fontSize: 11, fontWeight: '600' },
  method: { fontSize: 12, color: colors.textSecondary },
  empty: { textAlign: 'center', color: colors.textSecondary, marginTop: spacing.xl },
});
