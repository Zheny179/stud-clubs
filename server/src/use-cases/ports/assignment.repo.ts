import type { PersonType } from '@studclubs/shared'

export interface AssignmentRepo {
  /** @description Идентификаторы клубов с незаполненной датой прекращения*/
  findActiveClubIds(
    subjectType: PersonType,
    personId: string
  ): Promise<string[]>
}
