import type { SessionUserDto } from '../session.js'

export interface LoginOutput {
  token: string
  expiresAt: string
  user: SessionUserDto
}
