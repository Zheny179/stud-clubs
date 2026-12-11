import { UnauthorizedError } from '../../errors/index.js'
import type { GetCurrentUserInput } from './get-current-user.input.js'
import type { GetCurrentUserOutput } from './get-current-user.output.js'
import { GUEST, resolveScope, toSessionUser } from '../session.js'
import type { GetCurrentUserRepositories } from './get-current-user.repositories.js'

/** */
export class GetCurrentUserUseCase {
  /**
   * Конструктор
   * @param repos репозитории для работы
   */
  constructor(private readonly repos: GetCurrentUserRepositories) {}

  /**
   * Получает данные пользователя текущей сессии, определяет его роль и область видимости
   * @param input Идентификатор учетной записи из сессии
   */
  public async execute(
    input: GetCurrentUserInput
  ): Promise<GetCurrentUserOutput> {
    if (input.accountId === null) return GUEST

    const account = await this.repos.accounts.findById(input.accountId)
    if (account === null || account.status === 'BLOCKED') {
      throw new UnauthorizedError('Требуется вход в Систему.')
    }

    const { role, ledClubIds } = await resolveScope(
      account,
      this.repos.assignments
    )
    return toSessionUser(account, role, ledClubIds)
  }
}
