import type { AccountRepo } from '../../ports/account.repo.js'
import type { AuditRepo } from '../../ports/audit.repo.js'
import type { StudentRepo } from '../../ports/student.repo.js'

/** Репозитории, необходимые для обновления профиля */
export interface UpdateProfileRepositories {
  readonly accounts: AccountRepo
  readonly students: StudentRepo
  readonly audit: AuditRepo
}
