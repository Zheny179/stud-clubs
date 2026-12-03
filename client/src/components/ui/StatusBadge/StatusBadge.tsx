import { Badge, type BadgeSize, type BadgeVariant } from '@components/ui/Badge'

export type KnownEntityStatus =
  | 'DRAFT'
  | 'PENDING'
  | 'MODERATION'
  | 'APPROVED'
  | 'ACTIVE'
  | 'OPEN'
  | 'REJECTED'
  | 'WITHDRAWN'
  | 'CLOSED'
  | 'ARCHIVED'

interface StatusMeta {
  label: string
  variant: BadgeVariant
}

const STATUS_CONFIG: Record<KnownEntityStatus, StatusMeta> = {
  DRAFT: { label: 'Черновик', variant: 'neutral' },
  PENDING: { label: 'На рассмотрении', variant: 'warning' },
  MODERATION: { label: 'На модерации', variant: 'warning' },
  APPROVED: { label: 'Одобрена', variant: 'success' },
  ACTIVE: { label: 'Активно', variant: 'success' },
  OPEN: { label: 'Набор открыт', variant: 'success' },
  REJECTED: { label: 'Отклонена', variant: 'danger' },
  WITHDRAWN: { label: 'Отозвана', variant: 'neutral' },
  CLOSED: { label: 'Набор закрыт', variant: 'info' },
  ARCHIVED: { label: 'В архиве', variant: 'neutral' },
}

export interface StatusBadgeProps {
  status: KnownEntityStatus | (string & {})
  label?: string | undefined
  size?: BadgeSize | undefined
  showDot?: boolean | undefined
  className?: string | undefined
}

/**
 * Доменный бейдж статуса заявки, объединения или набора.
 * Автоматически сопоставляет код статуса с человекочитаемой русской подписью
 * и семантическим цветовым вариантом.
 * @param {StatusBadgeProps} props - Параметры компонента.
 * @param {KnownEntityStatus | string} props.status - Код статуса.
 * @param {string} [props.label] - Переопределение отображаемого текста статуса.
 * @param {BadgeSize} [props.size] - Размер бейджа.
 * @param {boolean} [props.showDot] - Отображает индикаторную точку перед названием статуса.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <StatusBadge status="PENDING" />
 * <StatusBadge status="APPROVED" size="sm" />
 */
function StatusBadge(props: StatusBadgeProps) {
  const { status, label, size = 'md', showDot = true, className } = props

  const normalizedKey = status.toUpperCase() as KnownEntityStatus
  const meta: StatusMeta =
    normalizedKey in STATUS_CONFIG
      ? STATUS_CONFIG[normalizedKey]
      : { label: status, variant: 'neutral' }

  return (
    <Badge
      variant={meta.variant}
      size={size}
      showDot={showDot}
      className={className}
    >
      {label ?? meta.label}
    </Badge>
  )
}

export default StatusBadge
