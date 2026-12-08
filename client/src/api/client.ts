const API_BASE_URL: string = import.meta.env.VITE_API_BASE_URL ?? '/api'

interface RequestConfig {
  method?: 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE' | undefined
  body?: Record<string, string> | undefined
  headers?: Record<string, string> | undefined
  params?: Record<string, unknown> | undefined
}

/**
 * HTTP-запрос
 * @param endpoint конечная точка API
 * @param config конфигурация запроса
 */
export async function apiClient(endpoint: string, config: RequestConfig = {}) {
  const { method = 'GET', body, headers = {} } = config

  const url = new URL(`${API_BASE_URL}${endpoint}`, window.location.origin)

  const requestHeader = {
    'Content-Type': 'application/json',
    ...headers,
  }

  try {
    const response = await fetch(url.toString(), {
      method,
      headers: requestHeader,
      body: body !== undefined ? JSON.stringify(body) : null,
    })

    if (!response.ok) {
      throw new Error(
        `Ошибка запроса: ${response.status} — ${response.statusText}`
      )
    }

    return await response.json()
  } catch (err) {
    console.error(`Ошибка запроса ${err}`)
    throw err
  }
}
