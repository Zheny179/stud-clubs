import type { StudentRecord } from '../../ports/account.repo.js'

/** Результат обновления профиля */
export interface UpdateProfileOutput {
  readonly student: StudentRecord
}
