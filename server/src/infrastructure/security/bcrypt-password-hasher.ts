import bcrypt from 'bcryptjs'
import type { PasswordHasher } from '../../use-cases/ports/password-hasher.js'

/**
 * Реализация PasswordHasher на bcrypt
 */
export class BcryptPasswordHasher implements PasswordHasher {
  private readonly saltRounds = 10

  /**
   * Хеширует пароль
   * @param plain пароль в открытом виде
   */
  public async hash(plain: string): Promise<string> {
    return bcrypt.hash(plain, this.saltRounds)
  }

  /**
   * Сравнивает пароль с хешем
   * @param plain пароль в открытом виде
   * @param hash хеш
   */
  public async compare(plain: string, hash: string): Promise<boolean> {
    return bcrypt.compare(plain, hash)
  }
}
