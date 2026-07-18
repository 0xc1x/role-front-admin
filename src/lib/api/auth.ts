import type { LoginRequest, RegisterRequest, AuthResponse, AuthUser } from '@0xc1x/role-commons'
import { api, setToken, setRefreshToken, setTokenExpiresAt, clearAuth } from './client'

export type { LoginRequest, RegisterRequest, AuthResponse, AuthUser }

function persistSession(response: AuthResponse) {
  setToken(response.access_token)
  setRefreshToken(response.refresh_token)
  setTokenExpiresAt(response.expires_at)
}

export async function login(body: LoginRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/login', body, true)
  persistSession(response)
  return response
}

export async function register(body: RegisterRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/register', body, true)
  persistSession(response)
  return response
}

export async function getMe(): Promise<{ user: AuthUser }> {
  return api.get('/auth/me')
}

export function logout() {
  clearAuth()
}
