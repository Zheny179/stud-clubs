/** */
export class DatabaseUnavailableError extends Error {}
/** */
export class InvalidCredentialsError extends Error {}
/** */
export class AccountBlockedError extends Error {}
/** */
export class UnauthorizedError extends Error {}
/** */
export class ForbiddenError extends Error {}
/** */
export class FieldValidationError extends Error {
  /**
   * конструктор FieldValidationError
   * @param details список конкретных ошибок по каждому проблемному полю
   */
  constructor(public readonly details: { field: string; message: string }[]) {
    super('Проверьте правильность заполнения полей.')
  }
}
