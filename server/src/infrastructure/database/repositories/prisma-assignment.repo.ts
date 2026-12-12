import type { PrismaClient } from '../../../generated/prisma/client.js'
import type { AssignmentRepo } from '../../../use-cases/ports/assignment.repo.js'
import type { PersonType } from '@studclubs/shared'

/**
 * Реализация AssignmentRepo на Prisma
 */
export class PrismaAssignmentRepo implements AssignmentRepo {
  /**
   * конструктор
   * @param db PrismaClient
   */
  constructor(private readonly db: PrismaClient) {}

  /**
   * Находит идентификаторы клубов с действующими назначениями для лица
   * @param subjectType тип лица (STUDENT или EMPLOYEE)
   * @param personId идентификатор лица
   */
  public async findActiveClubIds(
    subjectType: PersonType,
    personId: string
  ): Promise<string[]> {
    const where =
      subjectType === 'STUDENT'
        ? { subjectType, studentId: personId, revokedAt: null }
        : { subjectType, employeeId: personId, revokedAt: null }

    const assignments = await this.db.leaderAssignment.findMany({
      where,
      select: { clubId: true },
    })

    return assignments.map((a) => a.clubId)
  }
}
