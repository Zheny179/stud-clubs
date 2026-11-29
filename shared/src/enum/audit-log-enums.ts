import type { ValueOf } from '@studclubs/shared'

/** @description Вид действия */
export const AUDIT_ACTION = {
  /** Создание */
  CREATE: 'CREATE',
  /** Изменение */
  UPDATE: 'UPDATE',
  /** Смена состояния */
  STATE_CHANGE: 'STATE_CHANGE',
  /** Удаление */
  DELETE: 'DELETE',
  /** Вход */
  LOGIN: 'LOGIN',
  /** Блокировка */
  BLOCK: 'BLOCK',
  /** Экспорт */
  EXPORT: 'EXPORT',
  /** Импорт */
  IMPORT: 'IMPORT',
  /** Сброс к демонстрационному набору */
  RESET: 'RESET',
} as const
export type AuditAction = ValueOf<typeof AUDIT_ACTION>
export const AUDIT_ACTIONS = Object.values(AUDIT_ACTION)

/** @description Тип объекта журнала */
export const AUDIT_ENTITY_TYPE = {
  /** Клуб */
  CLUB: 'CLUB',
  /** Обучающийся */
  STUDENT: 'STUDENT',
  /** Сотрудник */
  EMPLOYEE: 'EMPLOYEE',
  /** Назначение руководителя */
  LEADER_ASSIGNMENT: 'LEADER_ASSIGNMENT',
  /** Учётная запись */
  USER_ACCOUNT: 'USER_ACCOUNT',
  /** Категория */
  CATEGORY: 'CATEGORY',
  /** Тег */
  TAG: 'TAG',
  /** Заявка */
  APPLICATION: 'APPLICATION',
  /** Участие */
  MEMBERSHIP: 'MEMBERSHIP',
  /** Операция над всей Системой — служебный код */
  SYSTEM: 'SYSTEM',
} as const
export type AuditEntityType = ValueOf<typeof AUDIT_ENTITY_TYPE>
export const AUDIT_ENTITY_TYPES = Object.values(AUDIT_ENTITY_TYPE)
