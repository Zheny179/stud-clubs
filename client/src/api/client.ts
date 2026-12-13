import { ApiRequestError, type ApiError } from '@studclubs/shared'

const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '/api'

export const TOKEN_STORAGE_KEY = 'token'

interface RequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | undefined
  body?: Record<string, unknown> | undefined
  headers?: Record<string, string> | undefined
  params?: Record<string, unknown> | undefined
}

/**
 * HTTP-запрос
 * @param endpoint конечная точка API
 * @param config конфигурация запроса
 */
export async function apiClient<T>(
  endpoint: string,
  config: RequestConfig = {}
): Promise<T> {
  const { method = 'GET', body, headers = {}, params } = config

  const url = new URL(`${API_BASE_URL}${endpoint}`, window.location.origin)

  if (params) {
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') {
        url.searchParams.set(key, String(value))
      }
    }
  }

  const token = sessionStorage.getItem(TOKEN_STORAGE_KEY)

  const requestHeader: Record<string, string> = {
    'Content-Type': 'application/json',
    ...headers,
  }

  if (token) {
    requestHeader.Authorization = `Bearer ${token}`
  }

  const response = await fetch(url.toString(), {
    method,
    headers: requestHeader,
    body: body !== undefined ? JSON.stringify(body) : null,
  })

  if (!response.ok) {
    const errorBody = (await response.json().catch(() => null)) as Pick<
      ApiError,
      'code' | 'message'
    > | null

    throw new ApiRequestError(
      errorBody?.code ?? 'INTERNAL_ERROR',
      errorBody?.message ??
        `Ошибка запроса: ${response.status} — ${response.statusText}`
    )
  }

  if (response.status === 204) {
    return undefined as T
  }

  return (await response.json()) as T
}
