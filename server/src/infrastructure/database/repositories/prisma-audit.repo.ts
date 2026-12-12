import { Prisma } from '../../../generated/prisma/client.js'
import type { PrismaClient } from '../../../generated/prisma/client.js'
import type {
  AuditRepo,
  AuditEntryInput,
} from '../../../use-cases/ports/audit.repo.js'

/**
 * Реализация AuditRepo на Prisma
 */
export class PrismaAuditRepo implements AuditRepo {
  /**
   * конструктор
   * @param db PrismaClient
   */
  constructor(private readonly db: PrismaClient) {}

  /**
   * Добавляет журнальную запись
   * @param entry входные данные журнальной записи
   */
  public async append(entry: AuditEntryInput): Promise<void> {
    await this.db.auditLog.create({
      data: {
        id: crypto.randomUUID(),
        occurredAt: new Date(),
        accountId: entry.accountId,
        actorRole: entry.actorRole,
        action: entry.action,
        entityType: entry.entityType,
        entityId: entry.entityId,
        entityTitle: entry.entityTitle,
        changes: entry.changes ?? Prisma.JsonNull,
        context: entry.context ?? Prisma.JsonNull,
      },
    })
  }
}
