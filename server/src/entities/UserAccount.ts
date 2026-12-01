import { Entity } from './shared/Entity.js'
import type { PersonType, AccountStatus } from '@studclubs/shared'
import { PERSON_TYPES, ACCOUNT_STATUSES } from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface UserAccountProps {
  id: string
  version: number

  /** @description Тип владельца */
  ownerType: PersonType
  studentId?: string
  employeeId?: string

  login: string
  /** @description Хеш пароля с солью */
  passwordHash: string

  status: AccountStatus

  createdAt: Date
  /** @description Дата последнего успешного входа */
  lastLoginAt?: Date
}

interface CreateUserAccountProps {
  ownerType: PersonType
  studentId?: string
  employeeId?: string

  login: string
  passwordHash: string

  status: AccountStatus

  lastLoginAt?: Date
}

/** @description Entity userAccount */
export class UserAccount extends Entity<UserAccountProps> {
  private constructor(userAccountProps: UserAccountProps) {
    super(userAccountProps)

    this.checkVersion()

    this.checkOwner()

    this.checkLogin()
    this.checkPasswordHash()

    this.checkStatus()

    this.checkLastLoginAt()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewUserAccount(
    props: CreateUserAccountProps
  ): UserAccount {
    return new UserAccount({
      ...props,
      id: randomUUID(),
      version: 1,
      createdAt: new Date(),
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: UserAccountProps): UserAccount {
    return new UserAccount(props)
  }

  // === Геттеры и сеттеры ===
  private get version(): number {
    return this.props.version
  }
  private get ownerType(): PersonType {
    return this.props.ownerType
  }
  private get studentId(): string | undefined {
    return this.props.studentId
  }
  private get employeeId(): string | undefined {
    return this.props.employeeId
  }
  private get login(): string {
    return this.props.login
  }
  private get passwordHash(): string {
    return this.props.passwordHash
  }
  private get status(): AccountStatus {
    return this.props.status
  }
  private get createdAt(): Date {
    return this.props.createdAt
  }
  private get lastLoginAt(): Date | undefined {
    return this.props.lastLoginAt
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version userAccount')
    }
  }

  private checkOwner = (): void => {
    if (!PERSON_TYPES.includes(this.ownerType)) {
      throw new Error('incorrect ownerType userAccount')
    }

    const hasStudent = this.studentId !== undefined
    const hasEmployee = this.employeeId !== undefined

    if (hasStudent === hasEmployee) {
      throw new Error('incorrect owner link userAccount')
    }
    if (this.ownerType === 'STUDENT' && !hasStudent) {
      throw new Error('incorrect owner link userAccount')
    }
    if (this.ownerType === 'EMPLOYEE' && !hasEmployee) {
      throw new Error('incorrect owner link userAccount')
    }
  }

  private checkLogin = (): void => {
    // TODO: Добавить LIMITS.login
    if (!(this.login.trim().length > 0)) {
      throw new Error('incorrect login userAccount')
    }
  }

  private checkPasswordHash = (): void => {
    if (!(this.passwordHash.trim().length > 0)) {
      throw new Error('incorrect passwordHash userAccount')
    }
  }

  private checkStatus = (): void => {
    if (!ACCOUNT_STATUSES.includes(this.status)) {
      throw new Error('incorrect status userAccount')
    }
  }

  private checkLastLoginAt = (): void => {
    if (this.lastLoginAt === undefined) {
      return
    }
    const diff: number = this.lastLoginAt.getTime() - this.createdAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect lastLoginAt or createdAt userAccount')
    }
  }
}
