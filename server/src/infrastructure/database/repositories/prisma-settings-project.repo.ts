import { PrismaClient } from '@prisma/client/extension'
import type { SettingsProjectRepo } from '../../../use-cases/ports/SettingsProject.repo.js'
import { SettingsProject } from '../../../entities/SettingsProject.js'
import { toSettingsProject } from '../mappers/settings-project.mapper.js'

// TODO: добавить в LIMITS
const SINGLETON_ID = 1

/** Реализация SettingsProjectRepo */
export class PrismaSettingsProjectRepo implements SettingsProjectRepo {
  /**
   * конструктор
   * @param db PrismaClient
   */
  constructor(private readonly db: PrismaClient) {}

  /** Возращяет настройки проекта */
  public async read(): Promise<SettingsProject | null> {
    const row = await this.db.settingsProject.findUnique({
      where: { id: SINGLETON_ID },
    })
    return row === null ? null : toSettingsProject(row)
  }

  /**
   * Оюновляет версию билда проекта
   * @param buildVersion версия билда проекта
   */
  public async upsert(buildVersion: string): Promise<void> {
    await this.db.settingsProject.upsert({
      where: { id: SINGLETON_ID },
      create: { id: SINGLETON_ID, buildVersion },
      update: { buildVersion },
    })
  }
}
