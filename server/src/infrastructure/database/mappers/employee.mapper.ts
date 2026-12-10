import type { Employee as EmployeeRow } from '../../../generated/prisma/client.js'
import type { EmployeeRecord } from '../../../use-cases/ports/account.repo.js'

/**
 * Строка БД → DTO сотрудника
 * @param row Employee
 */
export const toEmployeeRecord = (row: EmployeeRow): EmployeeRecord => {
  return {
    id: row.id,
    fullName: row.fullName,
    isWorking: row.isWorking,
    isAdmin: row.isAdmin,
  }
}
