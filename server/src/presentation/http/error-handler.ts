import type { ErrorRequestHandler, Response } from 'express'
import { ZodError } from 'zod'
import { BuildVersionInvalidError } from '../../use-cases/errors/BuildVersionInvalidError.js'
import { DatabaseUnavailableError } from '../../use-cases/errors/DatabaseUnavailableError.js'
import { SettingsNotFoundError } from '../../use-cases/errors/SettingsNotFoundError.js'

export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res: Response,
  _next
) => {
  if (error instanceof ZodError) {
    res.status(400).json({ message: 'Error invalid request body' })
    return
  }

  if (error instanceof BuildVersionInvalidError) {
    res.status(400).json({ message: 'Error invalid buildVersion' })
    return
  }

  // TODO: добавить журнал ошибок, пригодный для диагностики
  console.error(error)

  if (error instanceof DatabaseUnavailableError) {
    res
      .status(500)
      .json({ message: `Error connecting to DB, { cause: ${error} }` })
    return
  }

  if (error instanceof SettingsNotFoundError) {
    res.status(500).json({ message: 'Error unknown' })
    return
  }

  res.status(500).json({ message: 'Error unknown' })
  _next()
}
