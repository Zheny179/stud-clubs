import type { PrismaClient } from '../../../generated/prisma/client.js'
import type {
  AccountRepo,
  AccountRecord,
} from '../../../use-cases/ports/account.repo.js'
import { toAccountRecord } from '../mappers/account.mapper.js'

/**
 * Реализация AccountRepo на Prisma
 */
export class PrismaAccountRepo implements AccountRepo {
  /**
   * конструктор
   * @param db PrismaClient
   */
  constructor(private readonly db: PrismaClient) {}

  /**
   * Находит учётную запись по логину
   * @param login логин
   */
  public async findByLogin(login: string): Promise<AccountRecord | null> {
    const row = await this.db.userAccount.findUnique({
      where: { login },
      include: {
        student: true,
        employee: true,
      },
    })
    return row === null ? null : toAccountRecord(row)
  }

  /**
   * Находит учётную запись по идентификатору
   * @param id идентификатор
   */
  public async findById(id: string): Promise<AccountRecord | null> {
    const row = await this.db.userAccount.findUnique({
      where: { id },
      include: {
        student: true,
        employee: true,
      },
    })
    return row === null ? null : toAccountRecord(row)
  }

  /**
   * Устанавливает новый хеш пароля
   * @param id идентификатор учётной записи
   * @param hash хеш пароля
   */
  public async setPasswordHash(id: string, hash: string): Promise<void> {
    await this.db.userAccount.update({
      where: { id },
      data: { passwordHash: hash },
    })
  }

  /**
   * Обновляет дату последнего входа
   * @param id идентификатор учётной записи
   * @param at дата входа
   */
  public async touchLogin(id: string, at: Date): Promise<void> {
    await this.db.userAccount.update({
      where: { id },
      data: { lastLoginAt: at },
    })
  }
}
