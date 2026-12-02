import type { ValueOf } from '@studclubs/shared'

/** @description Тип физического лица */
export const PERSON_TYPE = {
  /** Обучающийся */
  STUDENT: 'STUDENT',
  /** Сотрудник */
  EMPLOYEE: 'EMPLOYEE',
} as const
export type PersonType = ValueOf<typeof PERSON_TYPE>
export const PERSON_TYPES = Object.values(PERSON_TYPE)
