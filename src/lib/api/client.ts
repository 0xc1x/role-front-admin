const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:4001/api/v1';

interface ApiError {
  statusCode: number;
  message: string | string[];
  error: string;
  details?: unknown;
}

export class ApiClientError extends Error {
  status: number;
  details?: unknown;

  constructor(status: number, message: string | string[], details?: unknown) {
    super(Array.isArray(message) ? message.join(', ') : message);
    this.status = status;
    this.details = details;
    this.name = 'ApiClientError';
  }
}

const STORAGE_KEY_TOKEN = 'auth_token';
const STORAGE_KEY_REFRESH = 'refresh_token';
const STORAGE_KEY_EXPIRES_AT = 'token_expires_at';

function getStorage(): Storage | undefined {
  if (typeof window === 'undefined') return undefined;
  try {
    return localStorage;
  } catch {
    return undefined;
  }
}

export function getToken(): string | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    return storage.getItem(STORAGE_KEY_TOKEN);
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  const storage = getStorage();
  if (!storage) return;
  try {
    if (token) {
      storage.setItem(STORAGE_KEY_TOKEN, token);
    } else {
      storage.removeItem(STORAGE_KEY_TOKEN);
    }
  } catch {}
}

export function getRefreshToken(): string | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    return storage.getItem(STORAGE_KEY_REFRESH);
  } catch {
    return null;
  }
}

export function setRefreshToken(token: string | null) {
  const storage = getStorage();
  if (!storage) return;
  try {
    if (token) {
      storage.setItem(STORAGE_KEY_REFRESH, token);
    } else {
      storage.removeItem(STORAGE_KEY_REFRESH);
    }
  } catch {}
}

export function getTokenExpiresAt(): string | null {
  const storage = getStorage();
  if (!storage) return null;
  try {
    return storage.getItem(STORAGE_KEY_EXPIRES_AT);
  } catch {
    return null;
  }
}

export function setTokenExpiresAt(expiresAt: string | null) {
  const storage = getStorage();
  if (!storage) return;
  try {
    if (expiresAt) {
      storage.setItem(STORAGE_KEY_EXPIRES_AT, expiresAt);
    } else {
      storage.removeItem(STORAGE_KEY_EXPIRES_AT);
    }
  } catch {}
}

export function clearAuth() {
  const storage = getStorage();
  if (!storage) return;
  try {
    storage.removeItem(STORAGE_KEY_TOKEN);
    storage.removeItem(STORAGE_KEY_REFRESH);
    storage.removeItem(STORAGE_KEY_EXPIRES_AT);
  } catch {}
}

let isRefreshing = false;
let refreshPromise: Promise<boolean> | null = null;

async function attemptTokenRefresh(): Promise<boolean> {
  const refreshToken = getRefreshToken();
  if (!refreshToken) return false;

  if (isRefreshing && refreshPromise) {
    return refreshPromise;
  }

  isRefreshing = true;
  refreshPromise = (async () => {
    try {
      const response = await fetch(`${API_BASE}/auth/refresh`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });

      if (!response.ok) {
        clearAuth();
        return false;
      }

      const data = await response.json();
      setToken(data.access_token);
      setRefreshToken(data.refresh_token);
      setTokenExpiresAt(data.expires_at);
      return true;
    } catch {
      clearAuth();
      return false;
    } finally {
      isRefreshing = false;
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

function isTokenExpired(): boolean {
  const expiresAt = getTokenExpiresAt();
  if (!expiresAt) return false;
  const expTime = new Date(expiresAt).getTime();
  return Date.now() >= expTime - 5 * 60 * 1000;
}

export async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options?: { skipAuth?: boolean },
): Promise<T> {
  if (options?.skipAuth) {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    const response = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    console.log('Response status:', response);
    if (!response.ok) {
      return handleError(response);
    }
    return response.json() as Promise<T>;
  }

  if (isTokenExpired()) {
    const refreshed = await attemptTokenRefresh();
    if (!refreshed) {
      clearAuth();
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
      throw new ApiClientError(401, 'Session expired');
    }
  }

  const token = getToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (response.status === 401) {
    const refreshed = await attemptTokenRefresh();
    if (refreshed) {
      const newToken = getToken();
      if (newToken) {
        headers['Authorization'] = `Bearer ${newToken}`;
      }
      const retryResponse = await fetch(`${API_BASE}${path}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined,
      });
      if (retryResponse.ok) {
        return retryResponse.json() as Promise<T>;
      }
    }
    clearAuth();
    if (typeof window !== 'undefined') {
      window.location.href = '/login';
    }
    throw new ApiClientError(401, 'Session expired');
  }

  if (!response.ok) {
    return handleError(response);
  }

  return response.json() as Promise<T>;
}

async function handleError<T>(response: Response): Promise<T> {
  let errorBody: ApiError;
  try {
    errorBody = await response.json();
  } catch {
    throw new ApiClientError(
      response.status,
      `Request failed with status ${response.status}`,
    );
  }
  throw new ApiClientError(
    response.status,
    errorBody.message ?? 'Unknown error',
    errorBody.details,
  );
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown, skipAuth?: boolean) =>
    request<T>('POST', path, body, { skipAuth }),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: <T>(path: string) => request<T>('DELETE', path),
};
