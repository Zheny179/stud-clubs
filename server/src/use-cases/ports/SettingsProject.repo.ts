interface SettingsProject {
  buildVersion: string
}

// TODO: временное решение создание таблицы с метаданными
export interface SettingsProjectRepo {
  read(): Promise<SettingsProject | null>
  upsert(buildVersion: string): Promise<void>
}
