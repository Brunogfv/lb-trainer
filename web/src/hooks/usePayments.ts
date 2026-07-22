import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { paymentService } from '@/services/payment.service'
import type { PaymentFormData, PaymentFilterParams } from '@/types'

export function usePayments(params?: PaymentFilterParams) {
  return useQuery({
    queryKey: ['payments', params],
    queryFn: () => paymentService.list(params),
  })
}

export function useCreatePayment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: PaymentFormData) => paymentService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
    },
  })
}

export function useMarkPaymentAsPaid() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, paidDate }: { id: string; paidDate?: string }) =>
      paymentService.markAsPaid(id, paidDate),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
    },
  })
}

export function useDeletePayment() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => paymentService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['payments'] })
    },
  })
}
