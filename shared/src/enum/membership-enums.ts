import type { ValueOf } from '@studclubs/shared'

/** @description Источник возникновения участия */
export const MEMBERSHIP_SOURCE = {
  /** Одобрение заявки */
  APPLICATION: 'APPLICATION',
  /** Ручное добавление руководителем */
  MANUAL: 'MANUAL',
} as const
export type MembershipSource = ValueOf<typeof MEMBERSHIP_SOURCE>
export const MEMBERSHIP_SOURCES = Object.values(MEMBERSHIP_SOURCE)

/** @description Роль в составе клуба */
export const MEMBERSHIP_ROLE = {
  /** Участник */
  MEMBER: 'MEMBER',
  /** Актив */
  CORE: 'CORE',
  /** Заместитель */
  DEPUTY: 'DEPUTY',
} as const
export type MembershipRole = ValueOf<typeof MEMBERSHIP_ROLE>
export const MEMBERSHIP_ROLES = Object.values(MEMBERSHIP_ROLE)

/** @description Состояние участия */
export const MEMBERSHIP_STATUS = {
  /** Активно */
  ACTIVE: 'ACTIVE',
  /** Завершено */
  ENDED: 'ENDED',
} as const
export type MembershipStatus = ValueOf<typeof MEMBERSHIP_STATUS>
export const MEMBERSHIP_STATUSES = Object.values(MEMBERSHIP_STATUS)

/** @description Причина завершения участия */
export const MEMBERSHIP_END_REASON = {
  /** Исключён */
  EXCLUDED: 'EXCLUDED',
  /** Выбыл сам */
  VOLUNTARY: 'VOLUNTARY',
  /** Выпущен */
  GRADUATED: 'GRADUATED',
  /** Отчислен */
  EXPELLED: 'EXPELLED',
} as const
export type MembershipEndReason = ValueOf<typeof MEMBERSHIP_END_REASON>
export const MEMBERSHIP_END_REASONS = Object.values(MEMBERSHIP_END_REASON)
