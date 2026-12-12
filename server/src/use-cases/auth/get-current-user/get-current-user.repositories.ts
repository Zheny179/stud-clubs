import type { AccountRepo } from '../../ports/account.repo.js'
import type { AssignmentRepo } from '../../ports/assignment.repo.js'

export interface GetCurrentUserRepositories {
  accounts: AccountRepo
  assignments: AssignmentRepo
}
