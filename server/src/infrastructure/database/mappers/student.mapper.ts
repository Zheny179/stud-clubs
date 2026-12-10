import type { Student as StudentRow } from '../../../generated/prisma/client.js'
import type { StudentRecord } from '../../../use-cases/ports/account.repo.js'

/**
 * Строка БД → DTO обучающегося
 * @param row Student
 */
export const toStudentRecord = (row: StudentRow): StudentRecord => {
  return {
    id: row.id,
    fullName: row.fullName,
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
