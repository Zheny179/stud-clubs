import { z } from 'zod'
import { LIMITS } from '../constants.js'
import { sessionUserSchema } from './sessionUserSchema.js'

/**
 * Учётные данные для входа (OpenAPI: LoginRequest).
 */
export const loginRequestSchema = z.object({
  login: z.string().min(LIMITS.login.min),
  password: z.string().min(LIMITS.password.min),
})

export type LoginRequestType = z.infer<typeof loginRequestSchema>

/**
 * Результат успешного входа (OpenAPI: LoginResult).
 */
export const loginResultSchema = z.object({
  token: z.string(),
  expiresAt: z.iso.datetime(),
  user: sessionUserSchema,
})

export type LoginResultType = z.infer<typeof loginResultSchema>
