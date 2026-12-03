/** @description Содержимое настроек пустое */
export class SettingsNotFoundError extends Error {
  /** заглушка */
  constructor() {
    super('Error settings project not found')
  }
}
