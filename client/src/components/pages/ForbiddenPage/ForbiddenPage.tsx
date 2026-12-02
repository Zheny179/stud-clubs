import styles from './ForbiddenPage.module.scss'
import type { UserRole } from '@studclubs/shared'
import { Link, useSearchParams } from 'react-router'
import { getRouteById } from '@/app/routes'
import clsx from 'clsx'

type NonGuestRole = Exclude<UserRole, 'GUEST'>

interface ForbiddenPageProps {
  requiredRole?: NonGuestRole | undefined
}

const ROLE_LABELS: Record<NonGuestRole, string> = {
  STUDENT: 'Обучающийся',
  LEADER: 'Руководитель',
  ADMIN: 'Администратор',
}

function isNonGuestRole(value: string | null): value is NonGuestRole {
  return value !== null && value in ROLE_LABELS
}

/**
 * Компонент страницы 403 «Доступ запрещён» (С-03, требование НМ-05).
 * @param {ForbiddenPageProps} props - Свойства компонента.
 * @returns {JSX.Element} Отрисованный компонент ForbiddenPage.
 */
function ForbiddenPage(props: ForbiddenPageProps) {
  const { requiredRole } = props
  // Получаем доступ к query-параметрам текущего URL (?redirect=...&requiredRole=...)
  const [searchParams] = useSearchParams()

  // Извлекаем путь возврата после повторного входа и требуемую роль из URL
  const redirect = searchParams.get('redirect')
  const roleParam = searchParams.get('requiredRole') || searchParams.get('role')

  // Приоритет отдаём валидной роли из query-параметра URL, иначе используем проп requiredRole
  const resolvedRole = isNonGuestRole(roleParam) ? roleParam : requiredRole
  // Получаем человекочитаемое название роли на русском языке для отображения в тексте
  const roleLabel = resolvedRole ? ROLE_LABELS[resolvedRole] : undefined

  // Формируем URL страницы входа: если передан непустой redirect, сохраняем его в параметрах
  const baseLoginPath = getRouteById('А-01')?.path ?? '/login'
  const loginUrl =
    redirect && redirect.trim() !== ''
      ? `${baseLoginPath}?redirect=${encodeURIComponent(redirect)}`
      : baseLoginPath

  // Получаем актуальный путь главной страницы из единого реестра маршрутов
  const homeUrl = getRouteById('П-01')?.path ?? '/'

  return (
    <section className={styles['forbidden-page']}>
      <div
        className={styles['forbidden-page__code']}
        aria-hidden="true"
      >
        403
      </div>
      <h1 className={styles['forbidden-page__title']}>Доступ запрещён</h1>
      <p className={styles['forbidden-page__desc']}>
        У вашей текущей учётной записи недостаточно прав для просмотра этой
        страницы.
        {roleLabel && (
          <>
            {' '}
            Требуемая роль:{' '}
            <strong className={styles['forbidden-page__role']}>
              {roleLabel}
            </strong>
            .
          </>
        )}
      </p>

      <div className={styles['forbidden-page__actions']}>
        <Link
          className={clsx(
            styles['forbidden-page__link'],
            styles['forbidden-page__link--primary']
          )}
          to={loginUrl}
        >
          Войти под другой учётной записью
        </Link>
        <Link
          className={styles['forbidden-page__link']}
          to={homeUrl}
        >
          На главную
        </Link>
      </div>
    </section>
  )
}

export default ForbiddenPage
