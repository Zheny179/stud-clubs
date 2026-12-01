import { Entity } from './shared/Entity.js'
import type { ApplicationStatus } from '@studclubs/shared'
import { LIMITS, APPLICATION_STATUSES } from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface ApplicationProps {
  id: string
  version: number

  studentId: string
  clubId: string

  motivationText: string
  experienceText?: string

  /** @description Согласие на обработку ПДн */
  consent: boolean
  consentVersion: string

  status: ApplicationStatus

  /** @description Дата подачи */
  createdAt: Date
  /** @description Дата решения */
  decidedAt?: Date
  /** @description Учётная запись */
  decidedByAccountId?: string
  /** @description Причина отказа */
  rejectionReason?: string
  /** @description Примечание руководителя */
  leaderComment?: string
}

interface CreateApplicationProps {
  studentId: string
  clubId: string

  motivationText: string
  experienceText?: string

  consent: boolean
  consentVersion: string

  status: ApplicationStatus

  decidedAt?: Date
  decidedByAccountId?: string
  rejectionReason?: string
  leaderComment?: string
}

/** @description Entity application */
export class Application extends Entity<ApplicationProps> {
  private constructor(applicationProps: ApplicationProps) {
    super(applicationProps)

    this.checkVersion()

    this.checkStudentId()
    this.checkClubId()

    this.checkMotivationText()
    this.checkExperienceText()

    this.checkConsent()
    this.checkConsentVersion()

    this.checkStatus()
    this.checkDecision()
    this.checkRejectionReason()
    this.checkLeaderComment()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewApplication(
    props: CreateApplicationProps
  ): Application {
    return new Application({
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
  public static restore(props: ApplicationProps): Application {
    return new Application(props)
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
  private get motivationText(): string {
    return this.props.motivationText
  }
  private get experienceText(): string | undefined {
    return this.props.experienceText
  }
  private get consent(): boolean {
    return this.props.consent
  }
  private get consentVersion(): string {
    return this.props.consentVersion
  }
  private get status(): ApplicationStatus {
    return this.props.status
  }
  private get createdAt(): Date {
    return this.props.createdAt
  }
  private get decidedAt(): Date | undefined {
    return this.props.decidedAt
  }
  private get decidedByAccountId(): string | undefined {
    return this.props.decidedByAccountId
  }
  private get rejectionReason(): string | undefined {
    return this.props.rejectionReason
  }
  private get leaderComment(): string | undefined {
    return this.props.leaderComment
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version application')
    }
  }

  private checkStudentId = (): void => {
    if (!(this.studentId.trim().length > 0)) {
      throw new Error('incorrect studentId application')
    }
  }

  private checkClubId = (): void => {
    if (!(this.clubId.trim().length > 0)) {
      throw new Error('incorrect clubId application')
    }
  }

  private checkMotivationText = (): void => {
    if (
      !(
        this.motivationText.trim().length >= LIMITS.motivation.min &&
        this.motivationText.trim().length <= LIMITS.motivation.max
      )
    ) {
      throw new Error('incorrect motivationText application')
    }
  }

  private checkExperienceText = (): void => {
    if (this.experienceText === undefined) {
      return
    }
    if (!(this.experienceText.trim().length <= LIMITS.experience.max)) {
      throw new Error('incorrect experienceText application')
    }
  }

  private checkConsent = (): void => {
    if (!this.consent) {
      throw new Error('incorrect consent application')
    }
  }

  private checkConsentVersion = (): void => {
    if (!(this.consentVersion.trim().length > 0)) {
      throw new Error('incorrect consentVersion application')
    }
  }

  private checkStatus = (): void => {
    if (!APPLICATION_STATUSES.includes(this.status)) {
      throw new Error('incorrect status application')
    }
  }

  private checkDecision = (): void => {
    const isDecided =
      this.status === 'APPROVED' ||
      this.status === 'REJECTED' ||
      this.status === 'WITHDRAWN'

    if (this.decidedAt === undefined && !isDecided) {
      return
    }
    if (this.decidedAt === undefined) {
      throw new Error('incorrect decidedAt application')
    }
    if (!isDecided) {
      throw new Error('incorrect decidedAt application')
    }
    if (
      this.decidedByAccountId === undefined ||
      !(this.decidedByAccountId.trim().length > 0)
    ) {
      throw new Error('incorrect decidedByAccountId application')
    }
    const diff: number = this.decidedAt.getTime() - this.createdAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect decidedAt or createdAt application')
    }
  }

  private checkRejectionReason = (): void => {
    const isRejected = this.status === 'REJECTED'

    if (this.rejectionReason === undefined && !isRejected) {
      return
    }
    if (this.rejectionReason === undefined) {
      throw new Error('incorrect rejectionReason application')
    }
    if (!isRejected) {
      throw new Error('incorrect rejectionReason application')
    }
    if (!(this.rejectionReason.trim().length >= LIMITS.rejectionReason.min)) {
      throw new Error('incorrect rejectionReason application')
    }
  }

  private checkLeaderComment = (): void => {
    if (this.leaderComment === undefined) {
      return
    }
    // TODO: Добавить LIMITS.leaderComment
    if (!(this.leaderComment.trim().length > 0)) {
      throw new Error('incorrect leaderComment application')
    }
  }
}
