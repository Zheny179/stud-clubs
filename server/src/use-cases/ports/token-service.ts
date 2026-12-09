export interface IssuedToken {
  token: string
  expiresAt: Date
}

export interface TokenService {
  issue(accountId: string): IssuedToken
  /** @description Бросает при неверной подписи или истёкшем сроке */
  verify(token: string): { accountId: string }
}
