import { resolveRole, type UserRole } from '@studclubs/shared'
import type { AccountRecord } from '../ports/account.repo.js'
import type { AssignmentRepo } from '../ports/assignment.repo.js'

export interface SessionUserDto {
  accountId: string | null
  role: UserRole
  displayName: string | null
  personId: string | null
  ledClubIds: string[]
}

export const GUEST: SessionUserDto = {
  accountId: null,
  role: 'GUEST',
  displayName: null,
  personId: null,
  ledClubIds: [],
}

/**
 * Область видимости и роль владельца записи
 * @param account Данные учетной записи
 * @param assignments Репозиторий для получения назначений и активных клубов
 */
export const resolveScope = async (
  account: AccountRecord,
  assignments: AssignmentRepo
): Promise<{ role: UserRole; ledClubIds: string[] }> => {
  const personId = account.student?.id ?? account.employee?.id
  const ledClubIds =
    personId === undefined
      ? []
      : await assignments.findActiveClubIds(account.ownerType, personId)

  const role = resolveRole({
    employee: account.employee,
    activeAssignmentCount: ledClubIds.length,
  })

  return { role, ledClubIds }
}

export const toSessionUser = (
  account: AccountRecord,
  role: UserRole,
  ledClubIds: string[]
): SessionUserDto => ({
  accountId: account.id,
  role,
  displayName: account.student?.fullName ?? account.employee?.fullName ?? null,
  personId: account.student?.id ?? account.employee?.id ?? null,
  ledClubIds,
})
