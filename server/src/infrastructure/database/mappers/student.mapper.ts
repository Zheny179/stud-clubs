import type { Student as StudentRow } from '../../../generated/prisma/client.js'
import type { StudentRecord } from '../../../use-cases/ports/account.repo.js'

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
 * Строка БД → DTO обучающегося
 * @param row Student
 */
export const toStudentRecord = (row: StudentRow): StudentRecord => {
  return {
    id: row.id,
    fullName: buildFullName(row.lastName, row.firstName, row.patronymic),
    groupName: row.groupName,
    course: row.course,
    specialtyCode: row.specialtyCode,
    email: row.email,
    phone: row.phone,
    enrolledAt: row.enrolledAt,
    status: row.studyStatus,
    graduationYear: row.graduationYear,
    leftAt: row.leftAt,
  }
}
