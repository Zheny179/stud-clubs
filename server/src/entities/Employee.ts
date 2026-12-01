import { Entity } from './shared/Entity.js'
import { randomUUID } from 'node:crypto'

// TODO: Пока что не реализованы типизированные ошибки, они будут потом
// TODO: Сделать документацию JSDoc

interface EmployeeProps {
  id: string
  version: number

  /** @description Фамилия */
  lastName: string
  /** @description Имя */
  firstName: string
  /** @description Отчество */
  patronymic?: string

  /** @description Должность */
  position: string
  /** @description Подразделение */
  department?: string

  email: string
  phone: string

  /** @description Признак действующего работника */
  isWorking: boolean
  /** @description Признак администратора */
  isAdmin: boolean
  /** @description Дата увольнения */
  terminatedAt?: Date

  createdAt: Date
  updatedAt: Date
}

interface CreateEmployeeProps {
  lastName: string
  firstName: string
  patronymic?: string

  position: string
  department?: string

  email: string
  phone: string

  isWorking: boolean
  isAdmin: boolean
  terminatedAt?: Date
}

/** @description Entity employee */
export class Employee extends Entity<EmployeeProps> {
  private constructor(employeeProps: EmployeeProps) {
    super(employeeProps)

    this.checkVersion()

    this.checkLastName()
    this.checkFirstName()
    this.checkPatronymic()

    this.checkPosition()
    this.checkDepartment()

    this.checkEmail()
    this.checkPhone()

    this.checkIsAdmin()
    this.checkTerminatedAt()

    this.checkDate()
  }

  // === Фабрики ===
  /**
   * заглушка
   * @param props заглушка
   */
  public static createNewEmployee(props: CreateEmployeeProps): Employee {
    const now = new Date()
    return new Employee({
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
  public static restore(props: EmployeeProps): Employee {
    return new Employee(props)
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

  private get position(): string {
    return this.props.position
  }
  private get department(): string | undefined {
    return this.props.department
  }
  private get email(): string {
    return this.props.email
  }
  private get phone(): string {
    return this.props.phone
  }
  private get isWorking(): boolean {
    return this.props.isWorking
  }
  private get isAdmin(): boolean {
    return this.props.isAdmin
  }
  private get terminatedAt(): Date | undefined {
    return this.props.terminatedAt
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
      throw new Error('incorrect version employee')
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

  private checkPosition = (): void => {
    if (!(this.position.trim().length > 0)) {
      throw new Error('incorrect position employee')
    }
  }

  private checkDepartment = (): void => {
    if (this.department === undefined) {
      return
    }
    if (!(this.department.trim().length > 0)) {
      throw new Error('incorrect department employee')
    }
  }

  private checkEmail = (): void => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.email.trim())) {
      throw new Error('incorrect email employee')
    }
  }

  private checkPhone = (): void => {
    // TODO: Добавить проверку формата телефона
    if (!(this.phone.trim().length > 0)) {
      throw new Error('incorrect phone employee')
    }
  }

  // ОЦ-11: администратором может быть только работающий сотрудник
  private checkIsAdmin = (): void => {
    if (this.isAdmin && !this.isWorking) {
      throw new Error('incorrect isAdmin employee')
    }
  }

  private checkTerminatedAt = (): void => {
    if (this.terminatedAt === undefined && this.isWorking) {
      return
    }
    if (this.terminatedAt === undefined) {
      throw new Error('incorrect terminatedAt employee')
    }
    if (this.isWorking) {
      throw new Error('incorrect terminatedAt employee')
    }
    const diff: number = this.terminatedAt.getTime() - this.createdAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect terminatedAt or createdAt employee')
    }
  }

  private checkDate = (): void => {
    const diff: number = this.updatedAt.getTime() - this.createdAt.getTime()
    if (!(diff >= 0)) {
      throw new Error('incorrect updatedAt or createdAt employee')
    }
  }
}
