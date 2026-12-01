import { Entity } from './shared/Entity.js'
import type { ClubStatus } from '@studclubs/shared'
import { LIMITS, CLUB_STATUSES } from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

// TODO: Реализовать сущность
interface Contact {
  readonly id: number
}

interface ClubProps {
  id: string
  slug: string
  version: number

  /** @description Направленность (категория) */
  categoryId: string
  /** @description Тематические метки (теги) */
  tagsId?: string[]

  name: string
  shortDescription: string
  fullDescription: string

  /** @description место проведения */
  place?: string
  /** @description Расписание */
  schedule?: string
  /** @description Состояние клуба */
  state: ClubStatus

  /** @description Дата основания */
  foundedAt: Date
  createdAt: Date
  lastVerified: Date

  /** @description Предельная численность */
  memberLimit: number | null

  /** @description Условия приёма */
  admissionNotes?: string

  contacts: Contact[]
  logo?: string
}

/** */
interface CreateClubProps {
  categoryId: string
  tagsId?: string[]

  name: string
  shortDescription: string
  fullDescription: string

  place?: string
  schedule?: string
  state: ClubStatus

  foundedAt: Date

  memberLimit: number | null

  admissionNotes?: string

  contacts: Contact[]
  logo?: string
}

/** @description Entity club */
export class Club extends Entity<ClubProps> {
  private constructor(clubProps: ClubProps) {
    super(clubProps)

    this.checkVersion()

    this.checkName()
    this.checkShortDescription()
    this.checkFullDescription()

    this.checkSchedule()
    this.checkState()

    this.checkFoundedAt()
    this.checkDate()

    this.checkMemberLimit()

    this.checkAdmissionNotes()
    this.checkContacts()
  }
  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewClub(props: CreateClubProps): Club {
    const now = new Date()
    return new Club({
      ...props,
      id: randomUUID(),
      // TODO: Сделать полноченную логику работы и заменить заглушки
      slug: 'заглушка',
      version: 1,
      createdAt: now,
      lastVerified: now,
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: ClubProps): Club {
    return new Club(props)
  }
  // === Геттеры и сеттеры ===
  // TODO: Сделать проверки на все свойства
  private get slug(): string {
    return this.props.slug
  }
  private get version(): number {
    return this.props.version
  }

  private get categoryId(): string {
    return this.props.categoryId
  }
  private get tagsId(): string[] | undefined {
    return this.props.tagsId
  }

  private get name(): string {
    return this.props.name
  }
  private get shortDescription(): string {
    return this.props.shortDescription
  }
  private get fullDescription(): string {
    return this.props.fullDescription
  }

  private get place(): string | undefined {
    return this.props.place
  }
  private get schedule(): string | undefined {
    return this.props.schedule
  }
  private get state(): ClubStatus {
    return this.props.state
  }

  private get foundedAt(): Date {
    return this.props.foundedAt
  }
  private get createdAt(): Date {
    return this.props.createdAt
  }
  private get lastVerified(): Date {
    return this.props.lastVerified
  }

  private get memberLimit(): number | null {
    return this.props.memberLimit
  }

  private get admissionNotes(): string | undefined {
    return this.props.admissionNotes
  }

  private get contacts(): Contact[] {
    return this.props.contacts
  }

  private get logo(): string | undefined {
    return this.props.logo
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version club')
    }
  }

  private checkName = (): void => {
    if (
      !(
        this.name.trim().length >= LIMITS.clubName.min &&
        this.name.trim().length <= LIMITS.clubName.max
      )
    ) {
      throw new Error('incorrect name club')
    }
  }

  private checkShortDescription = (): void => {
    if (
      !(
        this.shortDescription.trim().length >= LIMITS.shortDescription.min &&
        this.shortDescription.trim().length <= LIMITS.shortDescription.max
      )
    ) {
      throw new Error('incorrect shortDescription club')
    }
  }

  private checkFullDescription = (): void => {
    if (
      !(
        this.fullDescription.trim().length > 0 &&
        this.fullDescription.trim().length <= LIMITS.fullDescription.max
      )
    ) {
      throw new Error('incorrect fullDescription club')
    }
  }

  private checkSchedule = (): void => {
    if (this.schedule !== undefined) {
      if (!(this.schedule.trim().length >= 1)) {
        throw new Error('incorrect schedule club')
      }
    }
  }

  private checkState = (): void => {
    if (!CLUB_STATUSES.includes(this.state)) {
      throw new Error('incorrect state club')
    }
  }

  private checkFoundedAt = (): void => {
    const diff: number = this.createdAt.getTime() - this.foundedAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect createdAt or foundedAt club')
    }
  }

  private checkDate = (): void => {
    const diff: number = this.lastVerified.getTime() - this.createdAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect lastVerified or createdAt club')
    }
  }

  private checkMemberLimit = (): void => {
    if (this.memberLimit === null) {
      return
    }
    // TODO: Добавить 3 как LIMITS.memberLimit.min
    if (!Number.isInteger(this.memberLimit) || !(this.memberLimit >= 3)) {
      throw new Error('incorrect memberLimit club')
    }
  }

  private checkAdmissionNotes = (): void => {
    if (
      typeof this.admissionNotes === 'string' &&
      !(this.admissionNotes.trim().length <= 2500)
    ) {
      throw new Error('incorrect admissionNotes club')
    }
  }

  private checkContacts = (): void => {
    if (this.contacts.length === 0) {
      throw new Error('incorrect contacts club')
    }
  }
}
