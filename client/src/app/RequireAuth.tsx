import { useEffect, type ReactNode } from 'react'
import { useCurrentUser, useLogout } from '@/api/auth.ts'
import { Navigate, useLocation } from 'react-router'
import { TOKEN_STORAGE_KEY } from '@/api/client.ts'
import { Spinner } from '@components/ui/Spinner'
import type { UserRole } from '@studclubs/shared'

const ROLE_WEIGHT: Record<UserRole, number> = {
  GUEST: 0,
  STUDENT: 1,
  LEADER: 2,
  ADMIN: 3,
}

interface RequireAuthProps {
  children: ReactNode
  requiredRole: UserRole
}

/**
 * Guard-компонент, который проверяет наличие активной сессии и роль пользователя перед отображением защищённого маршрута. Если хотя бы одно условие не выполнено, компонент возвращает декларативный редирект вместо дочернего содержимого
 *
 * - Если `requiredRole === "GUEST"` — страница отдаётся любому посетителю,
 * запрос к серверу не выполняется
 * - Пока токен есть, но статус сессии неизвестен (`isLoading === true`), показывается `<Spinner />`, а не редирект
 * - Если токена или пользователя нет — редирект на `/login` с сохранением исходного адреса в `location.state.from`
 * - Если роль пользователя ниже требуемой — редирект на `/forbidden` (доступ есть, но прав не хватает — вход ничего не изменит)
 * @param props объект пропсов
 * @param props.children дочерний элемент (страница или `<Outlet />`), который отобразится только после успешного прохождения всех проверок
 * @param props.requiredRole минимальная роль, необходимая для доступа к `children`. Значение `"GUEST"` фактически отключает защиту
 * @example
 * // Публичная страница — доступна всем:
 * <RequireAuth requiredRole="GUEST">
 *  <HomePage />
 * </RequireAuth>
 *
 * // Только для руководителей и администраторов:
 * <RequireAuth requiredRole="LEADER">
 *  <ApplicationsPage />
 * </RequireAuth>
 */
function RequireAuth(props: RequireAuthProps) {
  const { children, requiredRole } = props

  const { data: user, isLoading, error } = useCurrentUser()
  const location = useLocation()
  const token = sessionStorage.getItem(TOKEN_STORAGE_KEY)
  const logout = useLogout()

  useEffect(() => {
    if (error) {
      console.error('Ошибка аутентификации: ', error)
    }
  }, [error, logout])

  if (requiredRole === 'GUEST') {
    return children
  }

  if (token && isLoading) {
    return <Spinner />
  }

  if (!token || !user) {
    return (
      <Navigate
        to="/login"
        state={{ from: location }}
        replace
      />
    )
  }

  if (ROLE_WEIGHT[user.role] < ROLE_WEIGHT[requiredRole]) {
    return (
      <Navigate
        to="/forbidden"
        replace
      />
    )
  }

  return children
}

export default RequireAuth
