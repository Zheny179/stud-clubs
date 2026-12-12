import type { PrismaClient } from '../../../generated/prisma/client.js'
import type {
  StudentRepo,
  ContactsPatch,
} from '../../../use-cases/ports/student.repo.js'
import type { StudentRecord } from '../../../use-cases/ports/account.repo.js'
import { toStudentRecord } from '../mappers/student.mapper.js'

/**
 * Реализация StudentRepo на Prisma
 */
export class PrismaStudentRepo implements StudentRepo {
  /**
   * конструктор
   * @param db PrismaClient
   */
  constructor(private readonly db: PrismaClient) {}

  /**
   * Обновляет контакты обучающегося (email и телефон)
   * @param id идентификатор обучающегося
   * @param patch изменения контактов
   */
  public async updateContacts(
    id: string,
    patch: ContactsPatch
  ): Promise<StudentRecord> {
    const data: Record<string, unknown> = {}

    if (patch.email !== undefined) {
      data.email = patch.email === null ? null : { set: patch.email }
    }

    if (patch.phone !== undefined) {
      data.phone = { set: patch.phone }
    }

    const row = await this.db.student.update({
      where: { id },
      data,
    })
    return toStudentRecord(row)
  }
}
