import { z } from 'zod'
import { USER_ROLE } from '../../enum/role-enums.js'

/**
 * Сведения о текущем пользователе в рамках сессии (OpenAPI: `SessionUser`).
 * @property {string | null} accountId - UUID учётной записи пользователя или `null`.
 * @property {USER_ROLE[number]} role - Роль пользователя в системе (значения из {@link USER_ROLE}).
 * @property {string | null} displayName - Отображаемое имя пользователя или `null`, если не задано.
 * @property {string | null} personId - UUID связанной карточки физического лица (персоны) или `null`.
 * @property {string[]} ledClubIds - Массив UUID клубов, которыми руководит пользователь.
 * @example
 * sessionUserSchema.parse({
 *   accountId: '550e8400-e29b-41d4-a716-446655440000',
 *   role: USER_ROLE[0],
 *   displayName: 'Иван Иванов',
 *   personId: '123e4567-e89b-12d3-a456-426614174000',
 *   ledClubIds: [],
 * })
 */
export const sessionUserSchema = z.object({
  accountId: z.uuid().nullable(),
  role: z.enum(USER_ROLE),
  displayName: z.string().nullable(),
  personId: z.uuid().nullable(),
  ledClubIds: z.array(z.uuid()),
})

/**
 * Тип данных текущего пользователя сессии, выведенный из {@link sessionUserSchema}.
 */
export type SessionUserType = z.infer<typeof sessionUserSchema>
