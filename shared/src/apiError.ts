/**
 * Детализация ошибки по конкретному полю
 */
export interface ApiErrorDetail {
  field: string
  message: string
}

/**
 * Структура ошибки, возвращаемой API
 */
export interface ApiError {
  /** Внутренний код ошибки */
  code: string
  /** Человекочитаемое описание ошибки */
  message: string
  /** Дополнительные детали ошибки (например, список невалидных полей) */
  details?: ApiErrorDetail[] | undefined
}

/**
 * Кастомный класс ошибки для обработки сбоев при запросах к API
 * Используется при отклонении промисов в HTTP-клиенте
 * @example
 * throw new ApiRequestError('VALIDATION_ERROR', 'Ошибка валидации', [
 *   { field: 'email', message: 'Некорректный формат' }
 * ])
 */
export class ApiRequestError extends Error implements ApiError {
  code: string
  details?: ApiErrorDetail[] | undefined

  /**
   * Создает экземпляр ошибки API
   * @param code - Код ошибки от сервера или клиента
   * @param message - Сообщение об ошибке для логирования или отображения
   * @param details - Словарь с дополнительным контекстом ошибки
   */
  constructor(code: string, message: string, details?: ApiErrorDetail[]) {
    super(message)

    this.name = this.constructor.name
    this.code = code
    this.details = details
  }
}
