import z from 'zod'
import { LIMITS } from '../constants.js'

/**
 * Схема входа (OpenAPI LoginRequest)
 * Логин: 2-100 символов, пароль: не менее 8 символов
 */
export const loginSchema = z.object({
  login: z.string().min(LIMITS.login.min).max(LIMITS.login.max),
  password: z.string().min(LIMITS.password.min),
})

export type LoginInput = z.infer<typeof loginSchema>

/**
 * Схема смены пароля (OpenAPI /api/auth/password)
 * Текущий пароль обязателен, новый должен содержать буквы и цифры, не менее 8 символов
 */
export const changePasswordSchema = z.object({
  currentPassword: z.string().min(1),
  newPassword: z
    .string()
    .min(LIMITS.password.min)
    .regex(
      /(?=.*[0-9])(?=.*[A-Za-zА-Яа-яЁё]).{8,}/,
      'Пароль должен содержать буквы и цифры'
    ),
})

export type ChangePasswordInput = z.infer<typeof changePasswordSchema>
