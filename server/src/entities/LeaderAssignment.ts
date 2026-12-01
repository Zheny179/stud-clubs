import { Entity } from './shared/Entity.js'
import type { PersonType } from '@studclubs/shared'
import { PERSON_TYPES } from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface LeaderAssignmentProps {
  id: string
  version: number

  clubId: string
  /** @description Тип назначаемого лица */
  subjectType: PersonType
  studentId?: string
  employeeId?: string

  /** @description Сотрудник-администратор */
  grantedByEmployeeId: string
  /** @description Дата назначения */
  grantedAt: Date
  /** @description Дата прекращения полномочий */
  revokedAt?: Date
  /** @description Основание прекращения */
  revokeReason?: string
}

interface CreateLeaderAssignmentProps {
  clubId: string
  subjectType: PersonType
  studentId?: string
  employeeId?: string

  grantedByEmployeeId: string
  grantedAt: Date
  revokedAt?: Date
  revokeReason?: string
}

/** @description Entity leaderAssignment */
export class LeaderAssignment extends Entity<LeaderAssignmentProps> {
  private constructor(leaderAssignmentProps: LeaderAssignmentProps) {
    super(leaderAssignmentProps)

    this.checkVersion()

    this.checkClubId()
    this.checkSubject()

    this.checkGrantedByEmployeeId()
    this.checkGrantedAt()

    this.checkRevokedAt()
    this.checkRevokeReason()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewLeaderAssignment(
    props: CreateLeaderAssignmentProps
  ): LeaderAssignment {
    return new LeaderAssignment({
      ...props,
      id: randomUUID(),
      version: 1,
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: LeaderAssignmentProps): LeaderAssignment {
    return new LeaderAssignment(props)
  }

  // === Геттеры и сеттеры ===
  private get version(): number {
    return this.props.version
  }
  private get clubId(): string {
    return this.props.clubId
  }
  private get subjectType(): PersonType {
    return this.props.subjectType
  }
  private get studentId(): string | undefined {
    return this.props.studentId
  }
  private get employeeId(): string | undefined {
    return this.props.employeeId
  }
  private get grantedByEmployeeId(): string {
    return this.props.grantedByEmployeeId
  }
  private get grantedAt(): Date {
    return this.props.grantedAt
  }
  private get revokedAt(): Date | undefined {
    return this.props.revokedAt
  }
  private get revokeReason(): string | undefined {
    return this.props.revokeReason
  }

  /** Признак действующего назначения — производный */
  get isActive(): boolean {
    return this.props.revokedAt === undefined
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version leaderAssignment')
    }
  }

  private checkClubId = (): void => {
    if (!(this.clubId.trim().length > 0)) {
      throw new Error('incorrect clubId leaderAssignment')
    }
  }

  private checkSubject = (): void => {
    if (!PERSON_TYPES.includes(this.subjectType)) {
      throw new Error('incorrect subjectType leaderAssignment')
    }

    const hasStudent = this.studentId !== undefined
    const hasEmployee = this.employeeId !== undefined

    if (hasStudent === hasEmployee) {
      throw new Error('incorrect subject link leaderAssignment')
    }

    if (this.subjectType === 'STUDENT' && !hasStudent) {
      throw new Error('incorrect subject link leaderAssignment')
    }
    if (this.subjectType === 'EMPLOYEE' && !hasEmployee) {
      throw new Error('incorrect subject link leaderAssignment')
    }
  }

  private checkGrantedByEmployeeId = (): void => {
    if (!(this.grantedByEmployeeId.trim().length > 0)) {
      throw new Error('incorrect grantedByEmployeeId leaderAssignment')
    }
  }

  private checkGrantedAt = (): void => {
    if (Number.isNaN(this.grantedAt.getTime())) {
      throw new Error('incorrect grantedAt leaderAssignment')
    }
  }

  private checkRevokedAt = (): void => {
    if (this.revokedAt === undefined) {
      return
    }
    const diff: number = this.revokedAt.getTime() - this.grantedAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect revokedAt or grantedAt leaderAssignment')
    }
  }

  private checkRevokeReason = (): void => {
    const isRevoked = this.revokedAt !== undefined

    if (this.revokeReason === undefined && !isRevoked) {
      return
    }
    if (this.revokeReason === undefined) {
      throw new Error('incorrect revokeReason leaderAssignment')
    }
    if (!isRevoked) {
      throw new Error('incorrect revokeReason leaderAssignment')
    }
    if (!(this.revokeReason.trim().length > 0)) {
      throw new Error('incorrect revokeReason leaderAssignment')
    }
  }
}
