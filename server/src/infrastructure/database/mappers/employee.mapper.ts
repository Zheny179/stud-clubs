import type { Employee as EmployeeRow } from '../../../generated/prisma/client.js'
import type { EmployeeRecord } from '../../../use-cases/ports/account.repo.js'

/**
 * Собирает полное имя из раздельных полей
 * @param lastName заглушка
 * @param firstName заглушка
 * @param patronymic заглушка
 */
const buildFullName = (
  lastName: string,
  firstName: string,
  patronymic: string | null
): string => {
  return patronymic
    ? `${lastName} ${firstName} ${patronymic}`
    : `${lastName} ${firstName}`
}

/**
 * Строка БД → DTO сотрудника
 * @param row Employee
 */
export const toEmployeeRecord = (row: EmployeeRow): EmployeeRecord => {
  return {
    id: row.id,
    fullName: buildFullName(row.lastName, row.firstName, row.patronymic),
    isWorking: row.isWorking,
    isAdmin: row.isAdmin,
  }
}
