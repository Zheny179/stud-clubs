import z from 'zod'
import { ACCOUNT_STATUS } from '../../enum/user-account-enums.js'

export const AccountStatusSchema = z.enum(ACCOUNT_STATUS)

// TODO: декомпазировать
const DateStringSchema = z.iso.datetime()

/**
 * Учётная запись — доступ конкретного лица к закрытой части Системы
 */
export const AccountSchema = z.object({
  id: z.uuid(),
  login: z.string().min(2),
  /*  Состояние доступа */
  status: AccountStatusSchema,
  /*  Момент создания записи */
  createdAt: DateStringSchema,
  /*  Момент последнего успешного входа */
  lastLoginAt: DateStringSchema.nullable(),
})

export type Account = z.infer<typeof AccountSchema>
