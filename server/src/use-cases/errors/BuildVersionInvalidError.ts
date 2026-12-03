/** @description ошибка валидации версии билда */
export class BuildVersionInvalidError extends Error {
  /** заглушка */
  constructor() {
    super('Error invalid buildVersion')
  }
}
