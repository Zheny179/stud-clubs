export interface AuditEntryInput {
  accountId: string
  actorRole: string
  action:
    | 'CREATE'
    | 'UPDATE'
    | 'STATE_CHANGE'
    | 'DELETE'
    | 'LOGIN'
    | 'BLOCK'
    | 'EXPORT'
    | 'IMPORT'
    | 'RESET'
  entityType: string
  entityId: string
  entityTitle: string
  changes?:
    | { field: string; before: string | null; after: string | null }[]
    | null
  context?: string | null
}

export interface AuditRepo {
  append(entry: AuditEntryInput): Promise<void>
}
