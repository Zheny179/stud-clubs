import type { StudentRecord } from './account.repo.js'

export interface ContactsPatch {
  email?: string | null
  phone?: string
}

export interface StudentRepo {
  updateContacts(id: string, patch: ContactsPatch): Promise<StudentRecord>
}
