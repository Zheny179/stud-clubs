import z from 'zod'

/**
 * Схема валидации запроса на обновление контактных данных профиля (`PATCH /api/me/profile`).
 *
 * Правила валидации:
 * - Изменяемы только поля `email` и `phone`.
 * - Хотя бы одно из этих полей должно быть передано (не `undefined`).
 * @property {string | null} [email] - Новый email пользователя (может быть `null` для очистки).
 * @property {string} [phone] - Новый номер телефона пользователя (непустая строка).
 * @example
 * requestUpdateProfileSchema.parse({ email: 'user@example.com' }) // Успешно
 * requestUpdateProfileSchema.parse({ email: null })               // Успешно (очистка email)
 * requestUpdateProfileSchema.parse({})                            // Выбросит ZodError
 */
export const requestUpdateProfileSchema = z
  .object({
    email: z.string().email().nullable().optional(),
    phone: z.string().min(1).optional(),
  })
  .refine((data) => data.email !== undefined || data.phone !== undefined, {
    message: 'Передайте хотя бы одно поле: email или phone',
  })

/**
 * Тип данных для запроса обновления контактов профиля, выведенный из {@link requestUpdateProfileSchema}.
 */
export type RequestUpdateProfileType = z.infer<
  typeof requestUpdateProfileSchema
>
