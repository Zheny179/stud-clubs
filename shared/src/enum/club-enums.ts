import type { ValueOf } from '@studclubs/shared'

/** @description Состояние клуба */
export const CLUB_STATUS = {
  /** Набор открыт */
  RECRUITING: 'RECRUITING',
  /** действует */
  ACTIVE: 'ACTIVE',
  /** приостановлено */
  SUSPENDED: 'SUSPENDED',
  /** расформировано */
  ARCHIVED: 'ARCHIVED',
} as const
export type ClubStatus = ValueOf<typeof CLUB_STATUS>
export const CLUB_STATUSES = Object.values(CLUB_STATUS)
