import jwt from 'jsonwebtoken'
import type {
  TokenService,
  IssuedToken,
} from '../../use-cases/ports/token-service.js'

/**
 * Реализация TokenService на JWT
 */
export class JwtTokenService implements TokenService {
  /**
   * конструктор
   * @param secret секретный ключ для подписи
   * @param expiresIn срок действия токена в секундах (по умолчанию 12 часов = 43200 секунд)
   */
  constructor(
    private readonly secret: string,
    private readonly expiresIn: number = 12 * 60 * 60
  ) {}

  /**
   * Выпускает новый токен
   * @param accountId идентификатор учётной записи
   */
  public issue(accountId: string): IssuedToken {
    const token = jwt.sign({ accountId }, this.secret, {
      expiresIn: this.expiresIn,
    })

    const decoded = jwt.decode(token) as { exp: number }
    const expiresAt = new Date(decoded.exp * 1000)

    return { token, expiresAt }
  }

  /**
   * Проверяет токен и возвращает идентификатор учётной записи
   * @param token токен
   * @throws Error если токен недействителен или истёк
   */
  public verify(token: string): { accountId: string } {
    const decoded = jwt.verify(token, this.secret) as { accountId: string }
    return { accountId: decoded.accountId }
  }
}
