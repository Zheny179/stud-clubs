import { z } from 'zod'
import { LIMITS } from '../../constants.js'

/**
 * Учётные данные для входа (контракт: LoginRequest).
 *
 * Проверяется только минимальная длина пароля.
 * Состав (буквы + цифры) проверяется при задании пароля, а не при
 * входе, иначе политика паролей раскрывалась бы до
 * аутентификации.
 */
export const requestLoginSchema = z.object({
  login: z.string().min(LIMITS.login.min, 'Укажите логин'),
  password: z.string().min(LIMITS.password.min, 'Пароль не менее 8 символов'),
})

export type RequestLoginType = z.infer<typeof requestLoginSchema>
