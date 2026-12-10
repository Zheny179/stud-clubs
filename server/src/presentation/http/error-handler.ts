import type { ErrorRequestHandler, Response } from 'express'
import { ZodError } from 'zod'
import {
  AccountBlockedError,
  DatabaseUnavailableError,
  FieldValidationError,
  ForbiddenError,
  InvalidCredentialsError,
  UnauthorizedError,
} from '../../use-cases/errors/index.js'

/**
 * Единый обработчик ошибок API. Формат ответа: { code, message, details? }
 * @param error заглушка
 * @param _req заглушка
 * @param res заглушка
 * @param _next заглушка
 */
export const errorHandler: ErrorRequestHandler = (
  error,
  _req,
  res: Response,
  _next
) => {
  // Ошибки валидации Zod (неверный формат запроса)
  if (error instanceof ZodError) {
    res.status(400).json({
      code: 'VALIDATION_FAILED',
      message: 'Проверьте правильность заполнения полей.',
      details: error.issues.map((issue) => ({
        field: issue.path.join('.'),
        message: issue.message,
      })),
    })
    return
  }

  // Ошибки валидации полей (FieldValidationError)
  if (error instanceof FieldValidationError) {
    res.status(400).json({
      code: 'VALIDATION_FAILED',
      message: error.message,
      details: error.details,
    })
    return
  }

  // Неверные учётные данные (АУ-01)
  if (error instanceof InvalidCredentialsError) {
    res.status(401).json({
      code: 'INVALID_CREDENTIALS',
      message: error.message || 'Неверный логин или пароль.',
    })
    return
  }

  // Учётная запись заблокирована (В.4)
  if (error instanceof AccountBlockedError) {
    res.status(403).json({
      code: 'ACCOUNT_BLOCKED',
      message: error.message || 'Учётная запись заблокирована.',
    })
    return
  }

  // Требуется вход (Б-08)
  if (error instanceof UnauthorizedError) {
    res.status(401).json({
      code: 'UNAUTHORIZED',
      message: error.message || 'Требуется вход в Систему.',
    })
    return
  }

  // Недостаточно полномочий (Б-08, БР-07)
  if (error instanceof ForbiddenError) {
    res.status(403).json({
      code: 'FORBIDDEN',
      message: error.message || 'Недостаточно полномочий.',
    })
    return
  }

  // База данных недоступна (Т-03)
  if (error instanceof DatabaseUnavailableError) {
    res.status(503).json({
      code: 'DB_UNAVAILABLE',
      message: 'База данных недоступна.',
    })
    return
  }

  // TODO: добавить журнал ошибок, пригодный для диагностики
  console.error(error)

  // Неизвестная ошибка
  res.status(500).json({
    code: 'INTERNAL_ERROR',
    message: 'Внутренняя ошибка сервера.',
  })
  _next()
}
