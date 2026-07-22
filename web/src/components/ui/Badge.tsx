import { cn } from '@/utils/cn'
import { STATUS_LABELS } from '@/constants/theme'
import type { ReactNode } from 'react'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'gray' | 'accent' | 'primary'

interface BadgeProps {
  variant?: BadgeVariant
  children?: ReactNode
  className?: string
  status?: string
}

const variantStyles: Record<BadgeVariant, string> = {
  success: 'bg-success-50 text-success-700 border-success-200',
  warning: 'bg-warning-50 text-warning-700 border-warning-200',
  danger: 'bg-danger-50 text-danger-700 border-danger-200',
  gray: 'bg-gray-100 text-gray-700 border-gray-200',
  accent: 'bg-accent-50 text-accent-700 border-accent-200',
  primary: 'bg-primary-50 text-primary-700 border-primary-200',
}

const statusToVariant: Record<string, BadgeVariant> = {
  ACTIVE: 'success',
  INACTIVE: 'gray',
  PAUSED: 'warning',
  PAID: 'success',
  PENDING: 'warning',
  OVERDUE: 'danger',
  CANCELLED: 'gray',
  COMPLETED: 'success',
}

export function Badge({ variant, children, className, status }: BadgeProps) {
  const resolvedVariant = variant || (status ? statusToVariant[status] : 'gray')

  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        resolvedVariant && variantStyles[resolvedVariant],
        className
      )}
    >
      {status && STATUS_LABELS[status] ? STATUS_LABELS[status] : children}
    </span>
  )
}
