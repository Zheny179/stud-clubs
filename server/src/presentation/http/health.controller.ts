import { type Request, type Response, type NextFunction, Router } from 'express'
import { settingsProjectSchema } from '@studclubs/shared'
import type { CheckHealthUseCase } from '../../use-cases/system/check-health.use-case.js'

export const createHealthRouter = (checkHealth: CheckHealthUseCase): Router => {
  const router = Router()

  router.post(
    '/health',
    async (req: Request, res: Response, next: NextFunction) => {
      try {
        const body = settingsProjectSchema.parse(req.body)
        const result = await checkHealth.execute({
          buildVersion: body.buildVersion,
        })
        res.status(200).json(result)
      } catch (err) {
        next(err)
      }
    }
  )

  return router
}
