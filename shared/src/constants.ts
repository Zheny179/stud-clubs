/** @description Границы длины текстовых полей */
export const LIMITS = {
  /** Логин */
  login: { min: 2, max: 100 },
  /** Наименование клуба */
  clubName: { min: 2, max: 100 },
  /** Краткое описание */
  shortDescription: { min: 50, max: 200 },
  /** Полное описание */
  fullDescription: { max: 2500 },
  /** Наименование тега */
  tag: { min: 2, max: 40 },
  /** Мотивационное письмо */
  motivation: { min: 50, max: 1000 },
  /** Сведения об опыте */
  experience: { max: 500 },
  /** Причина отказа */
  rejectionReason: { min: 10 },
  /** Минимальная длина пароля */
  password: { min: 8 },
} as const
/** @description Срок ожидания заявки в днях, после которого она выделяется в очереди */
export const APPLICATION_WARNING_DAYS = 7
/** @description Число записей на странице списка по умолчанию */
export const DEFAULT_PAGE_SIZE = 20
