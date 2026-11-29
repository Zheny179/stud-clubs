import type { ValueOf } from '@studclubs/shared'

/** @description Состояние заявки */
export const APPLICATION_STATUS = {
  /** На рассмотрении */
  PENDING: 'PENDING',
  /** Одобрена */
  APPROVED: 'APPROVED',
  /** Отклонена */
  REJECTED: 'REJECTED',
  /** Отозвана заявителем */
  WITHDRAWN: 'WITHDRAWN',
} as const
export type ApplicationStatus = ValueOf<typeof APPLICATION_STATUS>
export const APPLICATION_STATUSES = Object.values(APPLICATION_STATUS)
