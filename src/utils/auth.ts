const TokenKey = 'token'

export function getToken(): string | null {
  return window.localStorage.getItem(TokenKey)
}

export function setToken(token: string): void {
  return window.localStorage.setItem(TokenKey, token)
}

export function removeToken(): void {
  return window.localStorage.removeItem(TokenKey)
}
