import { Entity } from './shared/Entity.js'
import type {
  MembershipSource,
  MembershipRole,
  MembershipStatus,
  MembershipEndReason,
} from '@studclubs/shared'
import {
  MEMBERSHIP_SOURCES,
  MEMBERSHIP_ROLES,
  MEMBERSHIP_STATUSES,
  MEMBERSHIP_END_REASONS,
} from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface MembershipProps {
  id: string
  version: number

  studentId: string
  clubId: string

  /** @description Источник возникновения участия */
  source: MembershipSource
  /** @description Заявка-источник; обязательна при источнике APPLICATION */
  sourceApplicationId?: string
  /** @description Причина ручного добавления; обязательна при источнике MANUAL */
  manualReason?: string

  role: MembershipRole
  status: MembershipStatus

  joinedAt: Date
  /** @description Дата завершения; обязательна при состоянии ENDED */
  endedAt?: Date
  /** @description Причина завершения; обязательна при состоянии ENDED */
  endReason?: MembershipEndReason
  /** @description Комментарий к завершению (В.2, УС-04) */
  leaveComment?: string
  /** @description Свободное примечание руководителя */
  note?: string

  updatedAt: Date
}

interface CreateMembershipProps {
  studentId: string
  clubId: string

  source: MembershipSource
  sourceApplicationId?: string
  manualReason?: string

  role: MembershipRole
  status: MembershipStatus

  joinedAt: Date
  endedAt?: Date
  endReason?: MembershipEndReason
  leaveComment?: string
  note?: string
}

/** @description Entity membership */
export class Membership extends Entity<MembershipProps> {
  private constructor(membershipProps: MembershipProps) {
    super(membershipProps)

    this.checkVersion()

    this.checkStudentId()
    this.checkClubId()

    this.checkSource()
    this.checkSourceApplicationId()
    this.checkManualReason()

    this.checkRole()
    this.checkStatus()

    this.checkEndedAt()
    this.checkEndReason()
    this.checkLeaveComment()
    this.checkNote()

    this.checkDate()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewMembership(props: CreateMembershipProps): Membership {
    return new Membership({
      ...props,
      id: randomUUID(),
      version: 1,
      updatedAt: new Date(),
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: MembershipProps): Membership {
    return new Membership(props)
  }

  // === Геттеры и сеттеры ===
  private get version(): number {
    return this.props.version
  }
  private get studentId(): string {
    return this.props.studentId
  }
  private get clubId(): string {
    return this.props.clubId
  }
  private get source(): MembershipSource {
    return this.props.source
  }
  private get sourceApplicationId(): string | undefined {
    return this.props.sourceApplicationId
  }
  private get manualReason(): string | undefined {
    return this.props.manualReason
  }
  private get role(): MembershipRole {
    return this.props.role
  }
  private get status(): MembershipStatus {
    return this.props.status
  }
  private get joinedAt(): Date {
    return this.props.joinedAt
  }
  private get endedAt(): Date | undefined {
    return this.props.endedAt
  }
  private get endReason(): MembershipEndReason | undefined {
    return this.props.endReason
  }
  private get leaveComment(): string | undefined {
    return this.props.leaveComment
  }
  private get note(): string | undefined {
    return this.props.note
  }
  private get updatedAt(): Date {
    return this.props.updatedAt
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version membership')
    }
  }

  private checkStudentId = (): void => {
    if (!(this.studentId.trim().length > 0)) {
      throw new Error('incorrect studentId membership')
    }
  }

  private checkClubId = (): void => {
    if (!(this.clubId.trim().length > 0)) {
      throw new Error('incorrect clubId membership')
    }
  }

  private checkSource = (): void => {
    if (!MEMBERSHIP_SOURCES.includes(this.source)) {
      throw new Error('incorrect source membership')
    }
  }

  private checkSourceApplicationId = (): void => {
    const fromApplication = this.source === 'APPLICATION'

    if (this.sourceApplicationId === undefined && !fromApplication) {
      return
    }
    if (this.sourceApplicationId === undefined) {
      throw new Error('incorrect sourceApplicationId membership')
    }
    if (!fromApplication) {
      throw new Error('incorrect sourceApplicationId membership')
    }
    if (!(this.sourceApplicationId.trim().length > 0)) {
      throw new Error('incorrect sourceApplicationId membership')
    }
  }

  private checkManualReason = (): void => {
    const isManual = this.source === 'MANUAL'

    if (this.manualReason === undefined && !isManual) {
      return
    }
    if (this.manualReason === undefined) {
      throw new Error('incorrect manualReason membership')
    }
    if (!isManual) {
      throw new Error('incorrect manualReason membership')
    }
    if (!(this.manualReason.trim().length > 0)) {
      throw new Error('incorrect manualReason membership')
    }
  }

  private checkRole = (): void => {
    if (!MEMBERSHIP_ROLES.includes(this.role)) {
      throw new Error('incorrect role membership')
    }
  }

  private checkStatus = (): void => {
    if (!MEMBERSHIP_STATUSES.includes(this.status)) {
      throw new Error('incorrect status membership')
    }
  }

  private checkEndedAt = (): void => {
    const isEnded = this.status === 'ENDED'

    if (this.endedAt === undefined && !isEnded) {
      return
    }
    if (this.endedAt === undefined) {
      throw new Error('incorrect endedAt membership')
    }
    if (!isEnded) {
      throw new Error('incorrect endedAt membership')
    }
    const diff: number = this.endedAt.getTime() - this.joinedAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect endedAt or joinedAt membership')
    }
  }

  private checkEndReason = (): void => {
    const isEnded = this.status === 'ENDED'

    if (this.endReason === undefined && !isEnded) {
      return
    }
    if (this.endReason === undefined) {
      throw new Error('incorrect endReason membership')
    }
    if (!isEnded) {
      throw new Error('incorrect endReason membership')
    }
    if (!MEMBERSHIP_END_REASONS.includes(this.endReason)) {
      throw new Error('incorrect endReason membership')
    }
  }

  private checkLeaveComment = (): void => {
    const isEnded = this.status === 'ENDED'

    if (this.leaveComment === undefined && !isEnded) {
      return
    }
    if (this.leaveComment === undefined) {
      throw new Error('incorrect leaveComment membership')
    }
    if (!isEnded) {
      throw new Error('incorrect leaveComment membership')
    }
    if (!(this.leaveComment.trim().length > 0)) {
      throw new Error('incorrect leaveComment membership')
    }
  }

  private checkNote = (): void => {
    if (this.note === undefined) {
      return
    }
    if (!(this.note.trim().length > 0)) {
      throw new Error('incorrect note membership')
    }
  }

  private checkDate = (): void => {
    const diff: number = this.updatedAt.getTime() - this.joinedAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect updatedAt or joinedAt membership')
    }
  }
}
