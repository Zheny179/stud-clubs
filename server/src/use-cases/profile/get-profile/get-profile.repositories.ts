import type { AccountRepo } from '../../ports/account.repo.js'

/** Репозитории, необходимые для получения профиля */
export interface GetProfileRepositories {
  readonly accounts: AccountRepo
}
