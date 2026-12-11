import type {
  UserAccount as UserAccountRow,
  Student as StudentRow,
  Employee as EmployeeRow,
} from '../../../generated/prisma/client.js'
import type { AccountRecord } from '../../../use-cases/ports/account.repo.js'
import { toStudentRecord } from './student.mapper.js'
import { toEmployeeRecord } from './employee.mapper.js'

/**
 * Строка БД → DTO учётной записи
 * @param row UserAccount с включёнными student и employee
 */
export const toAccountRecord = (
  row: UserAccountRow & {
    student: StudentRow | null
    employee: EmployeeRow | null
  }
): AccountRecord => {
  return {
    id: row.id,
    login: row.login,
    passwordHash: row.passwordHash,
    status: row.status,
    ownerType: row.ownerType,
    createdAt: row.createdAt,
    lastLoginAt: row.lastLoginAt,
    student: row.student ? toStudentRecord(row.student) : null,
    employee: row.employee ? toEmployeeRecord(row.employee) : null,
  }
}
