import type { AccountRepo } from '../../ports/account.repo.js'
import type { AssignmentRepo } from '../../ports/assignment.repo.js'
import type { AuditRepo } from '../../ports/audit.repo.js'

export interface ChangePasswordRepositories {
  accounts: AccountRepo
  assignments: AssignmentRepo
  audit: AuditRepo
}
