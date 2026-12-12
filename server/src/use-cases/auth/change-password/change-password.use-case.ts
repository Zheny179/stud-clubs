import { FieldValidationError, UnauthorizedError } from '../../errors/index.js'
import type { PasswordHasher } from '../../ports/password-hasher.js'
import type { UnitOfWork } from '../../ports/unit-of-work.js'
import type { ChangePasswordInput } from './change-password.input.js'
import type { ChangePasswordOutput } from './change-password.output.js'
import type { ChangePasswordRepositories } from './change-password.repositories.js'
import { resolveScope } from '../session.js'

/** */
export class ChangePasswordUseCase {
  /**
   * конструктор
   * @param uow заглушка
   * @param hasher заглушка
   */
  constructor(
    private readonly uow: UnitOfWork<ChangePasswordRepositories>,
    private readonly hasher: PasswordHasher
  ) {}

  /**
   * заглушка
   * @param input заглушка
   */
  public async execute(
    input: ChangePasswordInput
  ): Promise<ChangePasswordOutput> {
    await this.uow.run(async ({ accounts, assignments, audit }) => {
      const account = await accounts.findById(input.accountId)
      if (account === null || account.status === 'BLOCKED') {
        throw new UnauthorizedError('Требуется вход в Систему.')
      }

      if (
        !(await this.hasher.compare(
          input.currentPassword,
          account.passwordHash
        ))
      ) {
        throw new FieldValidationError([
          {
            field: 'currentPassword',
            message: 'Текущий пароль указан неверно',
          },
        ])
      }
      if (await this.hasher.compare(input.newPassword, account.passwordHash)) {
        throw new FieldValidationError([
          {
            field: 'newPassword',
            message: 'Новый пароль должен отличаться от текущего',
          },
        ])
      }

      const { role } = await resolveScope(account, assignments)

      await accounts.setPasswordHash(
        account.id,
        await this.hasher.hash(input.newPassword)
      )
      await audit.append({
        accountId: account.id,
        actorRole: role,
        action: 'UPDATE',
        entityType: 'user_account',
        entityId: account.id,
        entityTitle: account.login,
        changes: null,
        context: 'Смена пароля владельцем',
      })
    })
  }
}
