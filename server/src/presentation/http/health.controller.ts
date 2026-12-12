import { type Request, type Response, type NextFunction, Router } from 'express'
import type { CheckHealthUseCase } from '../../use-cases/system/check-health.use-case.js'

/**
 * Контроллер проверки работоспособности: GET /api/health
 * @param checkHealth Use-case проверки здоровья
 */
export const createHealthRouter = (checkHealth: CheckHealthUseCase): Router => {
  const router = Router()

  router.get(
    '/health',
    async (_req: Request, res: Response, next: NextFunction) => {
      try {
        const buildVersion = process.env.BUILD_VERSION ?? 'unknown'
        const result = await checkHealth.execute({ buildVersion })
        res.status(200).json(result)
      } catch (err) {
        next(err)
      }
    }
  )

  return router
}
