import {
  AccountBlockedError,
  InvalidCredentialsError,
} from '../../errors/index.js'
import type { PasswordHasher } from '../../ports/password-hasher.js'
import type { TokenService } from '../../ports/token-service.js'
import type { UnitOfWork } from '../../ports/unit-of-work.js'
import type { LoginInput } from './login.input.js'
import type { LoginOutput } from './login.output.js'
import type { LoginRepositories } from './login.repositories.js'
import { resolveScope, toSessionUser } from '../session.js'

/** */
export class LoginUseCase {
  /**
   * заглушка
   * @param uow заглушка
   * @param hasher заглушка
   * @param tokens заглушка
   */
  constructor(
    private readonly uow: UnitOfWork<LoginRepositories>,
    private readonly hasher: PasswordHasher,
    private readonly tokens: TokenService
  ) {}

  /**
   * заглушка
   * @param input заглушка
   */
  public async execute(input: LoginInput): Promise<LoginOutput> {
    return this.uow.run(async ({ accounts, assignments, audit }) => {
      const account = await accounts.findByLogin(input.login)

      // Единый отказ: не раскрываем, существует ли логин
      if (
        account === null ||
        !(await this.hasher.compare(input.password, account.passwordHash))
      ) {
        throw new InvalidCredentialsError('Неверный логин или пароль.')
      }

      if (account.status === 'BLOCKED') {
        throw new AccountBlockedError(
          'Учётная запись заблокирована. Обратитесь к администратору.'
        )
      }

      const { role, ledClubIds } = await resolveScope(account, assignments)

      const issued = this.tokens.issue(account.id)
      await accounts.touchLogin(account.id, new Date())
      await audit.append({
        accountId: account.id,
        actorRole: role,
        action: 'LOGIN',
        entityType: 'user_account',
        entityId: account.id,
        entityTitle: account.login,
        changes: null,
        context: null,
      })

      return {
        token: issued.token,
        expiresAt: issued.expiresAt.toISOString(),
        user: toSessionUser(account, role, ledClubIds),
      }
    })
  }
}
