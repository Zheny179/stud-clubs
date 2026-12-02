import { Entity } from './shared/Entity.js'
import type { UserRole, AuditAction, AuditEntityType } from '@studclubs/shared'
import {
  USER_ROLES,
  AUDIT_ACTIONS,
  AUDIT_ENTITY_TYPES,
} from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

// TODO: Реализовать структуру изменений «было → стало»
interface AuditChange {
  readonly field: string
}

interface AuditLogProps {
  id: string

  /** @description Момент совершения операции */
  occurredAt: Date
  /** @description Учётная запись, выполнившая операцию */
  accountId: string
  /** @description Роль, в которой лицо действовало */
  actorRole: UserRole

  action: AuditAction
  entityType: AuditEntityType
  entityId: string
  /** @description Снимок наименования объекта на момент операции */
  entityTitle: string

  /** @description Состав изменений */
  changes?: AuditChange[]
  /** @description Контекст операции */
  context?: string
}

interface CreateAuditLogProps {
  occurredAt: Date
  accountId: string
  actorRole: UserRole

  action: AuditAction
  entityType: AuditEntityType
  entityId: string
  entityTitle: string

  changes?: AuditChange[]
  context?: string
}

/** @description Entity auditLog */
export class AuditLog extends Entity<AuditLogProps> {
  private constructor(auditLogProps: AuditLogProps) {
    super(auditLogProps)

    this.checkOccurredAt()
    this.checkAccountId()
    this.checkActorRole()

    this.checkAction()
    this.checkEntityType()
    this.checkEntityId()
    this.checkEntityTitle()

    this.checkChanges()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewAuditLog(props: CreateAuditLogProps): AuditLog {
    return new AuditLog({
      ...props,
      id: randomUUID(),
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: AuditLogProps): AuditLog {
    return new AuditLog(props)
  }

  // === Геттеры и сеттеры ===
  private get occurredAt(): Date {
    return this.props.occurredAt
  }
  private get accountId(): string {
    return this.props.accountId
  }
  private get actorRole(): UserRole {
    return this.props.actorRole
  }
  private get action(): AuditAction {
    return this.props.action
  }
  private get entityType(): AuditEntityType {
    return this.props.entityType
  }
  private get entityId(): string {
    return this.props.entityId
  }
  private get entityTitle(): string {
    return this.props.entityTitle
  }
  private get changes(): AuditChange[] | undefined {
    return this.props.changes
  }
  private get context(): string | undefined {
    return this.props.context
  }

  // === checkFunctions ===
  private checkOccurredAt = (): void => {
    if (Number.isNaN(this.occurredAt.getTime())) {
      throw new Error('incorrect occurredAt auditLog')
    }
  }

  private checkAccountId = (): void => {
    if (!(this.accountId.trim().length > 0)) {
      throw new Error('incorrect accountId auditLog')
    }
  }

  private checkActorRole = (): void => {
    if (!USER_ROLES.includes(this.actorRole)) {
      throw new Error('incorrect actorRole auditLog')
    }
  }

  private checkAction = (): void => {
    if (!AUDIT_ACTIONS.includes(this.action)) {
      throw new Error('incorrect action auditLog')
    }
  }

  private checkEntityType = (): void => {
    if (!AUDIT_ENTITY_TYPES.includes(this.entityType)) {
      throw new Error('incorrect entityType auditLog')
    }
  }

  private checkEntityId = (): void => {
    if (!(this.entityId.trim().length > 0)) {
      throw new Error('incorrect entityId auditLog')
    }
  }

  // TODO: у участия, заявки и назначения нет наименования — задать правило снимка
  private checkEntityTitle = (): void => {
    if (!(this.entityTitle.trim().length > 0)) {
      throw new Error('incorrect entityTitle auditLog')
    }
  }

  private checkChanges = (): void => {
    const needsChanges =
      this.action === 'CREATE' ||
      this.action === 'UPDATE' ||
      this.action === 'STATE_CHANGE' ||
      this.action === 'DELETE' ||
      this.action === 'LOGIN' ||
      this.action === 'BLOCK' ||
      this.action === 'EXPORT' ||
      this.action === 'IMPORT' ||
      this.action === 'RESET'

    if (!needsChanges) {
      return
    }
    if (this.changes === undefined || !(this.changes.length > 0)) {
      throw new Error('incorrect changes auditLog')
    }
  }
}
