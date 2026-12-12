import { z } from 'zod'
import { LIMITS } from '../../constants.js'

/**
 * Базовая схема валидации нового пароля.
 *
 * Правила:
 * - Минимальная длина соответствует `LIMITS.password.min`.
 * - Содержит минимум одну цифру (`0-9`) и одну букву (`A-Za-zА-Яа-яЁё`).
 * @example
 * passwordSchema.parse('Secret123') // 'Secret123'
 */
export const passwordSchema = z
  .string()
  .min(LIMITS.password.min, {
    message: `Не менее ${LIMITS.password.min} символов`,
  })
  .regex(/^(?=.*[0-9])(?=.*[A-Za-zА-Яа-яЁё]).{8,}$/, {
    message: 'Пароль должен содержать и буквы, и цифры',
  })

/**
 * Тип валидного пароля, выведенный из {@link passwordSchema}.
 */
export type PasswordType = z.infer<typeof passwordSchema>

/**
 * Схема запроса на смену пароля (OpenAPI: `POST /api/auth/password`).
 * @property {string} currentPassword - Текущий пароль пользователя (обязателен).
 * @property {PasswordType} newPassword - Новый пароль, проходящий проверку по {@link passwordSchema}.
 */
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1, { message: 'Укажите текущий пароль' }),
  newPassword: passwordSchema,
})

/**
 * Тип данных для запроса смены пароля, выведенный из {@link changePasswordSchema}.
 */
export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
