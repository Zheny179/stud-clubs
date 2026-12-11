import type { ContactsPatch } from '../../ports/student.repo.js'

/** Входные данные для обновления контактов профиля */
export interface UpdateProfileInput {
  readonly accountId: string
  readonly patch: ContactsPatch
}
