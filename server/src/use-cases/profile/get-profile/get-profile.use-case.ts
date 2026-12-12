import { ForbiddenError, UnauthorizedError } from '../../errors/index.js'
import type { AccountRepo } from '../../ports/account.repo.js'
import type { GetProfileInput } from './get-profile.input.js'
import type { GetProfileOutput } from './get-profile.output.js'

/** */
export class GetProfileUseCase {
  /**
   * конструктор
   * @param accounts репозиторий учётных записей
   */
  constructor(private readonly accounts: AccountRepo) {}

  /**
   * Получает профиль обучающегося
   * @param input Идентификатор учётной записи
   */
  public async execute(input: GetProfileInput): Promise<GetProfileOutput> {
    const account = await this.accounts.findById(input.accountId)
    if (account === null) {
      throw new UnauthorizedError('Требуется вход в Систему.')
    }

    if (account.ownerType !== 'STUDENT' || account.student === null) {
      throw new ForbiddenError('Операция доступна только обучающемуся.')
    }

    return { student: account.student }
  }
}
