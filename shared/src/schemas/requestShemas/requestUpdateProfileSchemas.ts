import z from 'zod'

/**
 * Схема обновления контактов профиля (PATCH /api/me/profile)
 * Изменяемы только email и phone. Хотя бы одно поле обязательно.
 */
export const requestUpdateProfileSchema = z
  .object({
    email: z.string().email().nullable().optional(),
    phone: z.string().min(1).optional(),
  })
  .refine((data) => data.email !== undefined || data.phone !== undefined, {
    message: 'Передайте хотя бы одно поле: email или phone',
  })

export type RequestUpdateProfileType = z.infer<
  typeof requestUpdateProfileSchema
>
