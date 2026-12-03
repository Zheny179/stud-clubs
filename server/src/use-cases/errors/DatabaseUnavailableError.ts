/** @description не может подключиться к базе данных или прочитать её файлы */
export class DatabaseUnavailableError extends Error {
  /** заглушка */
  constructor() {
    super('Error connecting to DB')
  }
}
