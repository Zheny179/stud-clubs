import { z } from 'zod'
import { LIMITS } from '../../constants.js'
import { sessionUserSchema } from './session-user.schema.js'

/**
 * Учётные данные для входа в систему (OpenAPI: `LoginRequest`).
 *
 * Проверяется длина логина (от `LIMITS.login.min` до `LIMITS.login.max`)
 * и только минимальная длина пароля (`LIMITS.password.min`).
 * Состав пароля (буквы + цифры) проверяется при его создании или смене,
 * но не при входе — чтобы не раскрывать политику паролей до аутентификации.
 * @property {string} login - Логин пользователя.
 * @property {string} password - Пароль пользователя.
 * @example
 * loginSchema.parse({
 *   login: 'user_1',
 *   password: 'secretpassword',
 * })
 */
export const loginSchema = z.object({
  login: z
    .string()
    .min(LIMITS.login.min, 'Укажите логин')
    .max(LIMITS.login.max, `Максимум ${LIMITS.login.max} символов`),
  password: z
    .string()
    .min(
      LIMITS.password.min,
      `Пароль не менее ${LIMITS.password.min} символов`
    ),
})

/**
 * Тип учётных данных для запроса на вход, выведенный из {@link loginSchema}.
 */
export type LoginInput = z.infer<typeof loginSchema>

/**
 * Результат успешного входа в систему (OpenAPI: `LoginResult`).
 * @property {string} token - Токен доступа (например, JWT) для авторизованных запросов.
 * @property {string} expiresAt - Дата и время истечения срока действия токена в формате ISO 8601.
 * @property {import('./session-user.schema.js').SessionUserType} user - Данные сессии пользователя ({@link sessionUserSchema}).
 * @example
 * resultLoginSchema.parse({
 *   token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
 *   expiresAt: '2026-12-13T12:00:00Z',
 *   user: { accountId: null, role: 'ADMIN', displayName: 'Admin', personId: null, ledClubIds: [] },
 * })
 */
export const resultLoginSchema = z.object({
  token: z.string(),
  expiresAt: z.iso.datetime(),
  user: sessionUserSchema,
})

/**
 * Тип данных успешного ответа при входе, выведенный из {@link resultLoginSchema}.
 */
export type LoginResultType = z.infer<typeof resultLoginSchema>
