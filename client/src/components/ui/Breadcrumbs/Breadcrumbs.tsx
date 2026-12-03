import styles from './Breadcrumbs.module.scss'
import clsx from 'clsx'
import { Fragment } from 'react'
import { Link } from 'react-router'

export interface BreadcrumbItem {
  label: string
  to?: string | undefined
}

export interface BreadcrumbsProps {
  items: readonly BreadcrumbItem[]
  ariaLabel?: string | undefined
  separator?: string | undefined
  className?: string | undefined
}

/**
 * Навигационная цепочка «хлебных крошек» (требование НМ-03).
 * Рендерит семантический `<nav>` со списком `<ol>`, ссылками для промежуточных шагов
 * и `aria-current="page"` для текущей страницы.
 * @param {BreadcrumbsProps} props - Параметры компонента.
 * @param {BreadcrumbItem[]} props.items - Упорядоченный массив шагов навигации (от корня до текущей страницы).
 * @param {string} [props.ariaLabel] - Доступное имя навигационного блока для скринридеров.
 * @param {string} [props.separator] - Символ-разделитель между пунктами.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <Breadcrumbs
 *   items={[
 *     { label: 'Главная', to: '/' },
 *     { label: 'Каталог', to: '/clubs' },
 *     { label: 'Киберспортивный клуб' },
 *   ]}
 * />
 */
function Breadcrumbs(props: BreadcrumbsProps) {
  const {
    items,
    ariaLabel = 'Хлебные крошки',
    separator = '/',
    className,
  } = props

  if (items.length === 0) {
    return null
  }

  return (
    <nav
      aria-label={ariaLabel}
      className={clsx(styles.breadcrumbs, className)}
    >
      <ol className={styles.breadcrumbs__list}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1
          const key = `${item.to ?? 'current'}-${item.label}-${index}`

          return (
            <Fragment key={key}>
              <li className={styles.breadcrumbs__item}>
                {!isLast && item.to !== undefined ? (
                  <Link
                    to={item.to}
                    className={styles.breadcrumbs__link}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={styles.breadcrumbs__current}
                  >
                    {item.label}
                  </span>
                )}
              </li>

              {!isLast && (
                <li
                  aria-hidden="true"
                  className={styles.breadcrumbs__separator}
                >
                  {separator}
                </li>
              )}
            </Fragment>
          )
        })}
      </ol>
    </nav>
  )
}

export default Breadcrumbs
