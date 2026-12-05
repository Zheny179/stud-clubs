import { SettingsProject } from '../../entities/SettingsProject.js'

// TODO: временное решение создание таблицы с метаданными
export interface SettingsProjectRepo {
  read(): Promise<SettingsProject | null>
  upsert(buildVersion: string): Promise<void>
}
