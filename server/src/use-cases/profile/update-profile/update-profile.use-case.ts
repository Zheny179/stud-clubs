import { ForbiddenError, UnauthorizedError } from '../../errors/index.js'
import type { UnitOfWork } from '../../ports/unit-of-work.js'
import type { UpdateProfileInput } from './update-profile.input.js'
import type { UpdateProfileOutput } from './update-profile.output.js'
import type { UpdateProfileRepositories } from './update-profile.repositories.js'

/** */
export class UpdateProfileUseCase {
  /**
   * заглушка
   * @param uow заглушка
   */
  constructor(private readonly uow: UnitOfWork<UpdateProfileRepositories>) {}

  /**
   * Обновляет контакты профиля обучающегося (email и телефон)
   * @param input Идентификатор учётной записи и изменения контактов
   */
  public async execute(
    input: UpdateProfileInput
  ): Promise<UpdateProfileOutput> {
    return this.uow.run(async ({ accounts, students, audit }) => {
      const account = await accounts.findById(input.accountId)
      if (account === null) {
        throw new UnauthorizedError('Требуется вход в Систему.')
      }

      if (account.ownerType !== 'STUDENT' || account.student === null) {
        throw new ForbiddenError('Операция доступна только обучающемуся.')
      }

      const before = account.student
      const after = await students.updateContacts(
        account.student.id,
        input.patch
      )

      // Формируем список изменений для журнала
      const changes: {
        field: string
        before: string | null
        after: string | null
      }[] = []
      if (
        input.patch.email !== undefined &&
        input.patch.email !== before.email
      ) {
        changes.push({
          field: 'email',
          before: before.email,
          after: input.patch.email,
        })
      }
      if (
        input.patch.phone !== undefined &&
        input.patch.phone !== before.phone
      ) {
        changes.push({
          field: 'phone',
          before: before.phone,
          after: input.patch.phone,
        })
      }

      // Журналируем изменение, если были изменения
      if (changes.length > 0) {
        await audit.append({
          accountId: account.id,
          actorRole: 'STUDENT',
          action: 'UPDATE',
          entityType: 'student',
          entityId: account.student.id,
          entityTitle: before.fullName,
          changes,
          context: 'Обновление контактов профиля',
        })
      }

      return { student: after }
    })
  }
}
