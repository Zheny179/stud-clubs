import type { AccountStatus, PersonType } from '@studclubs/shared'
import type { StudentStatus } from '../../generated/prisma/enums.js'

export interface StudentRecord {
  id: string
  fullName: string
  groupName: string
  course: number
  specialtyCode: string
  email: string
  phone: string | null
  enrolledAt: Date
  status: StudentStatus
  graduationYear: number | null
  leftAt: Date | null
}

export interface EmployeeRecord {
  id: string
  fullName: string
  isWorking: boolean
  isAdmin: boolean
}

export interface AccountRecord {
  id: string
  login: string
  passwordHash: string
  status: AccountStatus
  ownerType: PersonType
  createdAt: Date
  lastLoginAt: Date | null
  student: StudentRecord | null
  employee: EmployeeRecord | null
}

export interface AccountRepo {
  findByLogin(login: string): Promise<AccountRecord | null>
  findById(id: string): Promise<AccountRecord | null>
  setPasswordHash(id: string, hash: string): Promise<void>
  touchLogin(id: string, at: Date): Promise<void>
}
