import { Entity } from './shared/Entity.js'
import type { EnrollmentStatus } from '@studclubs/shared'
import { ENROLLMENT_STATUSES } from '@studclubs/shared'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface StudentProps {
  id: string
  version: number

  /** @description Фамилия */
  lastName: string
  /** @description Имя */
  firstName: string
  /** @description Отчество */
  patronymic?: string
  groupName: string
  course: number
  specialtyCode: string

  email?: string
  phone: string

  /** @description Дата зачисления */
  enrolledAt: Date
  /** @description Статус обучения */
  enrollmentStatus: EnrollmentStatus
  /** @description Год выпуска */
  graduationYear?: number
  /** @description Дата прекращения обучения */
  leftAt?: Date

  createdAt: Date
  updatedAt: Date
}

interface CreateStudentProps {
  lastName: string
  firstName: string
  patronymic?: string
  groupName: string

  course: number
  specialtyCode: string

  email?: string
  phone: string

  enrolledAt: Date
  enrollmentStatus: EnrollmentStatus
  graduationYear?: number
  leftAt?: Date
}

/** @description Entity student */
export class Student extends Entity<StudentProps> {
  private constructor(studentProps: StudentProps) {
    super(studentProps)

    this.checkVersion()

    this.checkLastName()
    this.checkFirstName()
    this.checkPatronymic()

    this.checkGroupName()
    this.checkCourse()
    this.checkSpecialtyCode()

    this.checkEmail()
    this.checkPhone()

    this.checkEnrollmentStatus()
    this.checkGraduationYear()
    this.checkLeftAt()

    this.checkDate()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewStudent(props: CreateStudentProps): Student {
    const now = new Date()
    return new Student({
      ...props,
      id: randomUUID(),
      version: 1,
      createdAt: now,
      updatedAt: now,
    })
  }

  /**
   * заглушка
   * @param props заглушка
   */
  public static restore(props: StudentProps): Student {
    return new Student(props)
  }

  // === Геттеры и сеттеры ===
  private get version(): number {
    return this.props.version
  }
  private get lastName(): string {
    return this.props.lastName
  }
  private get firstName(): string {
    return this.props.firstName
  }
  private get patronymic(): string | undefined {
    return this.props.patronymic
  }
  private get groupName(): string {
    return this.props.groupName
  }
  private get course(): number {
    return this.props.course
  }
  private get specialtyCode(): string {
    return this.props.specialtyCode
  }
  private get email(): string | undefined {
    return this.props.email
  }
  private get phone(): string {
    return this.props.phone
  }
  private get enrolledAt(): Date {
    return this.props.enrolledAt
  }
  private get enrollmentStatus(): EnrollmentStatus {
    return this.props.enrollmentStatus
  }
  private get graduationYear(): number | undefined {
    return this.props.graduationYear
  }
  private get leftAt(): Date | undefined {
    return this.props.leftAt
  }
  private get createdAt(): Date {
    return this.props.createdAt
  }
  private get updatedAt(): Date {
    return this.props.updatedAt
  }

  // === checkFunctions ===
  private checkVersion = (): void => {
    if (!(this.version >= 1)) {
      throw new Error('incorrect version student')
    }
  }

  private checkLastName = (): void => {
    if (
      !(
        // TODO: Добавить LIMITS
        (this.lastName.trim().length >= 1 && this.lastName.trim().length <= 24)
      )
    ) {
      throw new Error('incorrect lastName Student')
    }
  }

  private checkFirstName = (): void => {
    if (
      !(
        // TODO: Добавить LIMITS
        (
          this.firstName.trim().length >= 2 &&
          this.firstName.trim().length <= 24
        )
      )
    ) {
      throw new Error('incorrect firstName Student')
    }
  }

  private checkPatronymic = (): void => {
    if (this.patronymic === undefined) {
      return
    }
    if (
      !(
        // TODO: Добавить LIMITS
        (
          this.patronymic.trim().length >= 3 &&
          this.patronymic.trim().length <= 24
        )
      )
    ) {
      throw new Error('incorrect patronymic Student')
    }
  }

  private checkGroupName = (): void => {
    if (!(this.groupName.trim().length > 0)) {
      throw new Error('incorrect groupName student')
    }
  }

  private checkCourse = (): void => {
    // TODO: Добавить LIMITS.course
    if (
      !Number.isInteger(this.course) ||
      !(this.course >= 1 && this.course <= 6)
    ) {
      throw new Error('incorrect course student')
    }
  }

  private checkSpecialtyCode = (): void => {
    if (!(this.specialtyCode.trim().length > 0)) {
      throw new Error('incorrect specialtyCode student')
    }
  }

  private checkEmail = (): void => {
    if (this.email === undefined) {
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())) {
      throw new Error('incorrect email student')
    }
  }

  private checkPhone = (): void => {
    // TODO: Добавить проверку формата телефона
    if (!(this.phone.trim().length > 0)) {
      throw new Error('incorrect phone student')
    }
  }

  private checkEnrollmentStatus = (): void => {
    if (!ENROLLMENT_STATUSES.includes(this.enrollmentStatus)) {
      throw new Error('incorrect enrollmentStatus student')
    }
  }

  private checkGraduationYear = (): void => {
    const isGraduated = this.enrollmentStatus === 'GRADUATED'

    if (this.graduationYear === undefined && !isGraduated) {
      return
    }
    if (this.graduationYear === undefined) {
      throw new Error('incorrect graduationYear student')
    }
    if (!isGraduated) {
      throw new Error('incorrect graduationYear student')
    }
    if (
      !Number.isInteger(this.graduationYear) ||
      !(this.graduationYear >= this.enrolledAt.getFullYear())
    ) {
      throw new Error('incorrect graduationYear student')
    }
  }

  private checkLeftAt = (): void => {
    const isEnrolled = this.enrollmentStatus === 'ENROLLED'

    if (this.leftAt === undefined && isEnrolled) {
      return
    }
    if (this.leftAt === undefined) {
      throw new Error('incorrect leftAt student')
    }
    if (isEnrolled) {
      throw new Error('incorrect leftAt student')
    }
    const diff: number = this.leftAt.getTime() - this.enrolledAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect leftAt or enrolledAt student')
    }
  }

  private checkDate = (): void => {
    const diff: number = this.updatedAt.getTime() - this.createdAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect updatedAt or createdAt student')
    }
    const enrolledDiff: number =
      this.createdAt.getTime() - this.enrolledAt.getTime()
    if (!(enrolledDiff >= 0)) {
      throw new Error('incorrect createdAt or enrolledAt student')
    }
  }
}
