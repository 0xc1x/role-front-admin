import type { LoginRequest, RegisterRequest, AuthResponse, AuthUser } from '@0xc1x/role-commons'
import { api, setToken, clearAuth } from './client'

export type { LoginRequest, RegisterRequest, AuthResponse, AuthUser }

export async function login(body: LoginRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/login', body, true)
  setToken(response.access_token)
  return response
}

export async function register(body: RegisterRequest): Promise<AuthResponse> {
  const response = await api.post<AuthResponse>('/auth/register', body, true)
  setToken(response.access_token)
  return response
}

export async function getMe(): Promise<{ user: AuthUser }> {
  return api.get('/auth/me')
}

export function logout() {
  clearAuth()
}
