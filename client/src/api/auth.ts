import { apiClient, TOKEN_STORAGE_KEY } from '@/api/client.ts'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { type Student, StudentSchema } from '@studclubs/shared'

export interface LoginRequest {
  login: string
  password: string
}

export interface LoginResult {
  token: string
  expiresAt: string
  user: {
    accountId: string
    role: string
    displayName: string
    personId: string
    ledClubIds: string[]
  }
}


/**
 * Ключ кэша TanStack Query для хранения данных текущего пользователя.
 */
export const AUTH_QUERY_KEY = ['auth', 'me'] as const

/**
 * Хук для получения и валидации профиля текущего авторизованного пользователя.
 * Запрос выполняется только при наличии токена в `sessionStorage`.
 *
 * @returns Объект состояния запроса TanStack Query с данными студента.
 */
export function useCurrentUser() {
  const token = sessionStorage.getItem(TOKEN_STORAGE_KEY)

  return useQuery({
    queryKey: AUTH_QUERY_KEY,
    queryFn: async (): Promise<Student> => {
      const rawData = await apiClient<unknown>('/auth/me')
      return StudentSchema.parse(rawData)
    },
    enabled: Boolean(token),
    staleTime: 5 * 60 * 1000,
  })
}

/**
 * Хук-мутация для выполнения входа в систему.
 * При успешном ответе сохраняет токен в `sessionStorage` и инвалидирует кэш профиля.
 *
 * @returns Объект мутации TanStack Query для отправки данных входа.
 */
export function useLogin() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (payload: LoginRequest) =>
      apiClient<LoginResult>('/auth/login', {
        method: 'POST',
        body: { ...payload },
      }),
    onSuccess: async (data) => {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, data.token)
      // Инвалидируем или сразу подгружаем данные пользователя для гардов
      await queryClient.invalidateQueries({ queryKey: AUTH_QUERY_KEY })
    },
  })
}

/**
 * Хук для выхода пользователя из системы.
 * Удаляет токен из `sessionStorage` и очищает данные пользователя из кэша.
 *
 * @returns Функция для выполнения выхода из аккаунта.
 */
export function useLogout() {
  const queryClient = useQueryClient()

  return () => {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY)
    queryClient.removeQueries({ queryKey: AUTH_QUERY_KEY })
  }
}
