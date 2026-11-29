import type { ValueOf } from '@studclubs/shared'

/** @description Статус обучения */
export const ENROLLMENT_STATUS = {
  /** Обучается */
  ENROLLED: 'ENROLLED',
  /** Выпущен */
  GRADUATED: 'GRADUATED',
  /** Отчислен */
  EXPELLED: 'EXPELLED',
} as const
export type EnrollmentStatus = ValueOf<typeof ENROLLMENT_STATUS>
export const ENROLLMENT_STATUSES = Object.values(ENROLLMENT_STATUS)
