import { useState } from 'react'
import { DataTable } from '@/components/datatable/DataTable'
import { PageHeader } from '@/components/shared/PageHeader'
import { Select } from '@/components/ui/Select'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Card, CardBody } from '@/components/ui/Card'
import { usePayments, useMarkPaymentAsPaid } from '@/hooks/usePayments'
import { PaymentStatus, type Payment } from '@/types'
import { formatCurrency, formatDate } from '@/utils/format'
import { CheckCircle } from 'lucide-react'

const statusOptions = [
  { value: '', label: 'Todos os status' },
  { value: PaymentStatus.PAID, label: 'Pago' },
  { value: PaymentStatus.PENDING, label: 'Pendente' },
  { value: PaymentStatus.OVERDUE, label: 'Vencido' },
  { value: PaymentStatus.CANCELLED, label: 'Cancelado' },
]

const summaryCards = [
  { label: 'Total Recebido', value: 'R$ 3.450,00', variant: 'success' as const },
  { label: 'Pendente', value: 'R$ 1.200,00', variant: 'warning' as const },
  { label: 'Vencido', value: 'R$ 350,00', variant: 'danger' as const },
]

export function PaymentList() {
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(0)

  const { data, isLoading } = usePayments({
    status: status as PaymentStatus | undefined,
    page,
    size: 10,
  })

  const { mutate: markAsPaid } = useMarkPaymentAsPaid()

  const payments: Payment[] = data?.data?.content || []

  const columns = [
    {
      key: 'clientName',
      header: 'Aluno',
      sortable: true,
      render: (p: Payment) => p.clientName || '—',
    },
    {
      key: 'amount',
      header: 'Valor',
      sortable: true,
      render: (p: Payment) => (
        <span className="font-medium">{formatCurrency(p.amount)}</span>
      ),
    },
    {
      key: 'dueDate',
      header: 'Vencimento',
      sortable: true,
      render: (p: Payment) => formatDate(p.dueDate),
    },
    {
      key: 'paidDate',
      header: 'Pagamento',
      render: (p: Payment) => (p.paidDate ? formatDate(p.paidDate) : '-'),
    },
    {
      key: 'status',
      header: 'Status',
      render: (p: Payment) => <Badge status={p.status} />,
    },
    {
      key: 'actions',
      header: '',
      render: (p: Payment) =>
        p.status === PaymentStatus.PENDING || p.status === PaymentStatus.OVERDUE ? (
          <Button
            size="sm"
            variant="ghost"
            leftIcon={<CheckCircle className="h-4 w-4 text-success-500" />}
            onClick={(e) => {
              e.stopPropagation()
              markAsPaid({ id: p.id })
            }}
          >
            Marcar Pago
          </Button>
        ) : null,
    },
  ]

  return (
    <div>
      <PageHeader title="Financeiro" />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        {summaryCards.map((card) => (
          <Card key={card.label}>
            <CardBody>
              <p className="text-sm text-gray-500">{card.label}</p>
              <p className={`text-2xl font-bold mt-1 text-${card.variant}-500`}>
                {card.value}
              </p>
            </CardBody>
          </Card>
        ))}
      </div>

      <div className="flex gap-4 mb-4">
        <div className="w-48">
          <Select
            options={statusOptions}
            value={status}
            onChange={(e) => { setStatus(e.target.value); setPage(0) }}
          />
        </div>
      </div>

      <DataTable
        columns={columns}
        data={payments}
        page={page}
        totalElements={data?.data?.totalElements || 0}
        onPageChange={setPage}
        onSearch={setSearch}
        searchValue={search}
        searchPlaceholder="Buscar por aluno..."
        isLoading={isLoading}
        emptyMessage="Nenhum pagamento encontrado"
      />
    </div>
  )
}
