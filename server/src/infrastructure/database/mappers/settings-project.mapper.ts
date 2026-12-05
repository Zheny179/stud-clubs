import type { SettingsProject as SettingsProjectRow } from '../../../generated/prisma/client.js'
import { SettingsProject } from '../../../entities/SettingsProject.js'

/**
 * Строка БД → сущность
 * @param row SettingsProject
 */
export const toSettingsProject = (row: SettingsProjectRow): SettingsProject => {
  return SettingsProject.restore({
    id: row.id.toString(),
    buildVersion: row.buildVersion,
    updatedAt: row.updatedAt,
  })
}
