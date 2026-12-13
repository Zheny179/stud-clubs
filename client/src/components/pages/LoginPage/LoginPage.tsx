import styles from './LoginPage.module.scss'
import { Button } from '@components/ui/Button'
import { Input } from '@components/ui/Input'
import type { SyntheticEvent } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { useLogin } from '@/api/auth.ts'
import { ApiRequestError, type UserRole } from '@studclubs/shared'
import { Alert } from '@components/ui/Alert'
import { SquareArrowRightEnter } from 'lucide-react'

/**
 * Соответствие ролей и адресов «домашних» страниц. Используется для редиректа после входа, когда исходный адрес (`from`) в `location.state` отсутствует — например, пользователь пришёл на `/login` напрямую, а не через защищённый маршрут
 */
const DEFAULT_PATH: Record<UserRole, string> = {
  GUEST: '/',
  STUDENT: '/me/applications',
  LEADER: '/lead/applications',
  ADMIN: '/admin',
}

/**
 * Компонент страницы авторизации с формой входа.
 */
function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { mutate: loginUser, isPending, error } = useLogin()

  const from = (location.state as { from?: Location })?.from?.pathname

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const login = String(formData.get('login') ?? '').trim()
    const password = String(formData.get('password') ?? '')

    loginUser(
      { login, password },
      {
        onSuccess: (data) =>
          navigate(from ?? DEFAULT_PATH[data.user.role], { replace: true }),
      }
    )
  }

  const errorMessage =
    error instanceof ApiRequestError
      ? error.message
      : error
        ? 'Не удалось выполнить вход. Проверьте соединение.'
        : null

  return (
    <form
      className={styles['login-page']}
      onSubmit={handleSubmit}
    >
      {errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

      <label>
        <span className="visually-hidden">Введите логин</span>
        <Input
          type="text"
          placeholder="Введите логин"
          name="login"
          autoComplete="username"
          disabled={isPending}
          required
        />
      </label>
      <label>
        <span className="visually-hidden">Введите пароль</span>
        <Input
          name="password"
          type="password"
          placeholder="Введите пароль"
          autoComplete="current-password"
          disabled={isPending}
          required
        />
      </label>
      <Button
        type="submit"
        icon={<SquareArrowRightEnter />}
        isLoading={isPending}
      >
        Войти
      </Button>
    </form>
  )
}

export default LoginPage
