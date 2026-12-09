import { USER_ROLE, type UserRole } from '@studclubs/shared'

/** @description Признаки, необходимые и достаточные для вычисления роли */
export interface RoleInput {
  /** Сотрудник-владелец записи */
  employee: { isWorking: boolean; isAdmin: boolean } | null
  /** Число действующих назначений руководителя */
  activeAssignmentCount: number
}

/**
 * Роль по владельцу учётной записи и действующим назначениям
 * @param input RoleInput
 * @example
 * const role = resolveRole({
 *   employee: account.employee,
 *   activeAssignmentCount: ledClubIds.length,
 * })
 */
export const resolveRole = (input: RoleInput): UserRole => {
  if (
    input.employee !== null &&
    input.employee.isAdmin &&
    input.employee.isWorking
  ) {
    return USER_ROLE.ADMIN
  }
  if (input.activeAssignmentCount > 0) {
    return USER_ROLE.LEADER
  }
  return USER_ROLE.STUDENT
}
