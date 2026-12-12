import { type Request, type Response, type NextFunction, Router } from 'express'
import { requestUpdateProfileSchema } from '@studclubs/shared'
import type { GetProfileUseCase } from '../../use-cases/profile/get-profile/get-profile.use-case.js'
import type { UpdateProfileUseCase } from '../../use-cases/profile/update-profile/update-profile.use-case.js'
import { UnauthorizedError } from '../../use-cases/errors/index.js'

/**
 * Контроллер профиля: /api/me/profile
 * @param getProfileUseCase Use-case получения профиля
 * @param updateProfileUseCase Use-case обновления контактов профиля
 */
export const createProfileRouter = (
  getProfileUseCase: GetProfileUseCase,
  updateProfileUseCase: UpdateProfileUseCase
): Router => {
  const router = Router()

  /**
   * GET /api/me/profile
   * Профиль обучающегося
   */
  router.get('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accountId = req.accountId
      if (!accountId) {
        throw new UnauthorizedError('Требуется вход в Систему.')
      }

      const result = await getProfileUseCase.execute({ accountId })
      res.status(200).json(result.student)
    } catch (err) {
      next(err)
    }
  })

  /**
   * PATCH /api/me/profile
   * Редактирование контактов профиля
   */
  router.patch('/', async (req: Request, res: Response, next: NextFunction) => {
    try {
      const accountId = req.accountId
      if (!accountId) {
        throw new UnauthorizedError('Требуется вход в Систему.')
      }

      const input = requestUpdateProfileSchema.parse(req.body)
      const patch: { email?: string | null; phone?: string } = {}
      if (input.email !== undefined) patch.email = input.email
      if (input.phone !== undefined) patch.phone = input.phone
      const result = await updateProfileUseCase.execute({ accountId, patch })
      res.status(200).json(result.student)
    } catch (err) {
      next(err)
    }
  })

  return router
}
