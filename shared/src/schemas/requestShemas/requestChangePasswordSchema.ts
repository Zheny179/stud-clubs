import { z } from 'zod'
import { LIMITS } from '../../constants.js'

export const passwordSchema = z
  .string()
  .min(LIMITS.password.min, {
    message: `Не менее ${LIMITS.password.min} символов`,
  })
  .regex(/^(?=.*[0-9])(?=.*[A-Za-zА-Яа-яЁё]).{8,}$/, {
    message: 'Пароль должен содержать и буквы, и цифры',
  })

export type PasswordType = z.infer<typeof passwordSchema>

export const requestChangePasswordSchema = z.object({
  currentPassword: z.string().min(1, { message: 'Укажите текущий пароль' }),
  newPassword: passwordSchema,
})

export type RequestChangePasswordType = z.infer<
  typeof requestChangePasswordSchema
>
