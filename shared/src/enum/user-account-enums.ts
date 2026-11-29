import type { ValueOf } from '@studclubs/shared'

/** @description Состояние учётной записи */
export const ACCOUNT_STATUS = {
  /** Активна */
  ACTIVE: 'ACTIVE',
  /** Заблокирована */
  BLOCKED: 'BLOCKED',
} as const
export type AccountStatus = ValueOf<typeof ACCOUNT_STATUS>
export const ACCOUNT_STATUSES = Object.values(ACCOUNT_STATUS)
