import { type Request, type Response, type NextFunction, Router } from 'express'
import { loginSchema, changePasswordSchema } from '@studclubs/shared'
import type { LoginUseCase } from '../../use-cases/auth/login/login.use-case.js'
import type { GetCurrentUserUseCase } from '../../use-cases/auth/get-current-user/get-current-user.use-case.js'
import type { ChangePasswordUseCase } from '../../use-cases/auth/change-password/change-password.use-case.js'
import { UnauthorizedError } from '../../use-cases/errors/index.js'

/**
 * Контроллер аутентификации: /api/auth/*
 * @param loginUseCase Use-case входа
 * @param getCurrentUserUseCase Use-case получения текущего пользователя
 * @param changePasswordUseCase Use-case смены пароля
 */
export const createAuthRouter = (
  loginUseCase: LoginUseCase,
  getCurrentUserUseCase: GetCurrentUserUseCase,
  changePasswordUseCase: ChangePasswordUseCase
): Router => {
  const router = Router()

  /**
   * POST /api/auth/login
   * Вход по логину и паролю
   */
  router.post(
    '/login',
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const input = loginSchema.parse(req.body)
        const result = await loginUseCase.execute(input)
        res.status(200).json(result)
      } catch (err) {
        next(err)
      }
    }
  )

  /**
   * GET /api/auth/me
   * Текущая роль и область видимости
   */
  router.get('/me', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accountId = req.accountId ?? null
      const result = await getCurrentUserUseCase.execute({ accountId })
      res.status(200).json(result)
    } catch (err) {
      next(err)
    }
  })

  /**
   * POST /api/auth/password
   * Смена собственного пароля
   */
  router.post(
    '/password',
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const accountId = req.accountId
        if (!accountId) {
          throw new UnauthorizedError('Требуется вход в Систему.')
        }

        const input = changePasswordSchema.parse(req.body)
        await changePasswordUseCase.execute({
          accountId,
          currentPassword: input.currentPassword,
          newPassword: input.newPassword,
        })
        res.status(204).send()
      } catch (err) {
        next(err)
      }
    }
  )

  return router
}
