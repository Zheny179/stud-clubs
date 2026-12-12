import { z } from 'zod'
import { USER_ROLE } from '../enum/role-enums.js'

/**
 * Сведения о текущем пользователе (OpenAPI: SessionUser).
 */
export const sessionUserSchema = z.object({
  accountId: z.uuid().nullable(),
  role: z.enum(USER_ROLE),
  displayName: z.string().nullable(),
  personId: z.uuid().nullable(),
  ledClubIds: z.array(z.uuid()),
})

export type SessionUserType = z.infer<typeof sessionUserSchema>
