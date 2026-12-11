import type { StudentRecord } from '../../ports/account.repo.js'

/** Результат получения профиля */
export interface GetProfileOutput {
  readonly student: StudentRecord
}
