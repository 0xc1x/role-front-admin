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

export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return sessionStorage.getItem('auth_token');
  } catch {
    return null;
  }
}

export function setToken(token: string | null) {
  if (typeof window === 'undefined') return;
  try {
    if (token) {
      sessionStorage.setItem('auth_token', token);
    } else {
      sessionStorage.removeItem('auth_token');
    }
  } catch {}
}

export function clearAuth() {
  setToken(null);
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.removeItem('refresh_token');
    } catch {}
  }
}

export async function request<T>(
  method: string,
  path: string,
  body?: unknown,
  options?: { skipAuth?: boolean },
): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (!options?.skipAuth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  const response = await fetch(`${API_BASE}${path}`, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  if (!response.ok) {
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

  return response.json() as Promise<T>;
}

export const api = {
  get: <T>(path: string) => request<T>('GET', path),
  post: <T>(path: string, body?: unknown, skipAuth?: boolean) =>
    request<T>('POST', path, body, { skipAuth }),
  patch: <T>(path: string, body?: unknown) => request<T>('PATCH', path, body),
  delete: <T>(path: string) => request<T>('DELETE', path),
};
