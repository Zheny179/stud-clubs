import styles from './NotFoundPage.module.scss'
import type { UserRole } from '@studclubs/shared'
import { Search } from 'lucide-react'
import { Icon } from '@/components/ui/Icon'
import type { RouteId } from '@/app/types'
import { getRouteById } from '@/app/routes'
import { Link } from 'react-router'

interface NotFoundPageProps {
  role?: UserRole | undefined
}

interface NotFoundLinkItem {
  id: RouteId
  label: string
  allowedRoles?: readonly UserRole[] | undefined
}

const NOT_FOUND_LINKS: NotFoundLinkItem[] = [
  { id: 'П-01', label: 'На главную' },
  { id: 'П-02', label: 'Каталог' },
  { id: 'ЛК-01', label: 'Мои заявки', allowedRoles: ['STUDENT'] },
  { id: 'ЛК-02', label: 'Мои объединения', allowedRoles: ['STUDENT'] },
  { id: 'РК-01', label: 'Панель руководителя', allowedRoles: ['LEADER'] },
  { id: 'РК-02', label: 'Заявки клуба', allowedRoles: ['LEADER'] },
  { id: 'АД-01', label: 'Панель администратора', allowedRoles: ['ADMIN'] },
  { id: 'АД-02', label: 'Реестр клубов', allowedRoles: ['ADMIN'] },
]

/**
 * Компонент NotFoundPage.
 * @param props Свойства компонента
 * @returns {JSX.Element} Отрисованный компонент NotFoundPage.
 */
function NotFoundPage(props: NotFoundPageProps) {
  const { role = 'GUEST' } = props

  const availableLinks = NOT_FOUND_LINKS.filter(
    (item) => !item.allowedRoles || item.allowedRoles.includes(role)
  )

  return (
    <section className={styles['not-found-page']}>
      <div className={styles['not-found-page__code']}>404</div>
      <h1 className={styles['not-found-page__title']}>Страница не найдена</h1>
      <p className={styles['not-found-page__desc']}>
        Упс, видимо страница не найдена, либо перемещена. Рекомендуется зайти на
        главную страницу
      </p>
      <form
        role="search"
        className={styles['not-found-page__search']}
        onSubmit={(e) => e.preventDefault()}
      >
        <Icon>
          <Search />
        </Icon>
        <input
          className={styles['not-found-page__search-input']}
          type="search"
          name="search"
          aria-label="Поиск по каталогу"
          placeholder="Поиск по каталогу..."
        />
      </form>
      <nav
        className={styles['not-found-page__nav']}
        aria-label="Полезные разделы"
      >
        <ul className={styles['not-found-page__list']}>
          {availableLinks.map((item) => {
            const route = getRouteById(item.id)

            if (!route) {
              return null
            }

            return (
              <li
                className={styles['not-found-page__item']}
                key={item.id}
              >
                <Link
                  className={styles['not-found-page__link']}
                  to={route.path}
                >
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>
    </section>
  )
}

export default NotFoundPage
