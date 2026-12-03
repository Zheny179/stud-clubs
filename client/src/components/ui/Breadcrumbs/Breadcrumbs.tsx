import {
  useBreadcrumbs,
  type UseBreadcrumbsOptions,
} from '@hooks/useBreadcrumbs'
import clsx from 'clsx'
import { Fragment } from 'react'
import { Link } from 'react-router'
import styles from './Breadcrumbs.module.scss'

export interface BreadcrumbItem {
  label: string
  to?: string | undefined
}

export interface BreadcrumbsProps extends UseBreadcrumbsOptions {
  /**
   * Явный список шагов навигации. Если не передан, цепочка вычисляется автоматически через `useBreadcrumbs()`.
   */
  items?: readonly BreadcrumbItem[] | undefined
  /**
   * Доступное имя навигационного блока для скринридеров.
   * @default 'Хлебные крошки'
   */
  ariaLabel?: string | undefined
  /**
   * Символ-разделитель между пунктами.
   * @default '/'
   */
  separator?: string | undefined
  /**
   * Скрывать ли цепочку, если она состоит из одного элемента (корневая страница).
   * @default true
   */
  hideOnRoot?: boolean | undefined
  className?: string | undefined
}

/**
 * Навигационная цепочка «хлебных крошек» (требование НМ-03).
 * Поддерживает как ручную передачу шагов (`items`), так и автоматическое построение
 * по текущему маршруту и реестру `ROUTES` через `useBreadcrumbs()`.
 * Рендерит семантический `<nav>` со списком `<ol>`, ссылками для промежуточных шагов,
 * разделителем (`aria-hidden="true"`) и `aria-current="page"` для текущей страницы.
 * @param {BreadcrumbsProps} props - Параметры компонента.
 * @returns {JSX.Element | null} Отрисованная навигационная цепочка или `null`, если элементов недостаточно.
 * @example
 * <Breadcrumbs />
 * <Breadcrumbs currentLabel="Киберспортивный клуб" />
 */
function Breadcrumbs(props: BreadcrumbsProps) {
  const {
    items: itemsProp,
    currentLabel,
    includeHome,
    ariaLabel = 'Хлебные крошки',
    separator = '/',
    hideOnRoot = true,
    className,
  } = props

  const autoItems = useBreadcrumbs({ currentLabel, includeHome })
  const items = itemsProp ?? autoItems

  if (items.length === 0 || (hideOnRoot && items.length <= 1)) {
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
