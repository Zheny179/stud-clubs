import type { ValueOf } from '@studclubs/shared'

/** @description Роль пользователя */
export const USER_ROLE = {
  /** Гость — без входа */
  GUEST: 'GUEST',
  /** Обучающийся */
  STUDENT: 'STUDENT',
  /** Руководитель клуба */
  LEADER: 'LEADER',
  /** Администратор */
  ADMIN: 'ADMIN',
} as const
export type UserRole = ValueOf<typeof USER_ROLE>
export const USER_ROLES = Object.values(USER_ROLE)
