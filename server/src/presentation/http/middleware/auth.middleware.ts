import type { NextFunction, Request, Response } from 'express'
import type { TokenService } from '../../../use-cases/ports/token-service.js'
import type { AccountRepo } from '../../../use-cases/ports/account.repo.js'

/**
 * Middleware аутентификации. Извлекает accountId из токена и добавляет в request.
 * Если токен отсутствует или недействителен — accountId = null (гость).
 * @param tokens Сервис работы с токенами
 * @param accounts Репозиторий учётных записей
 */
export const createAuthMiddleware =
  (tokens: TokenService, accounts: AccountRepo) =>
  async (req: Request, _res: Response, next: NextFunction): Promise<void> => {
    try {
      const authHeader = req.headers.authorization
      if (!authHeader?.startsWith('Bearer ')) {
        req.accountId = null
        return next()
      }

      const token = authHeader.slice(7)
      let accountId: string | null = null

      try {
        const payload = tokens.verify(token)
        const account = await accounts.findById(payload.accountId)

        // Проверяем, что учётная запись существует и не заблокирована
        if (account !== null && account.status !== 'BLOCKED') {
          accountId = account.id
        }
      } catch {
        // Токен недействителен — остаёмся гостем
      }

      req.accountId = accountId
      next()
    } catch (err) {
      next(err)
    }
  }
