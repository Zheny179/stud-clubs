import styles from './PageHeader.module.scss'
import clsx from 'clsx'
import type { ReactNode } from 'react'
import { Breadcrumbs } from '@components/ui/Breadcrumbs'

export interface PageHeaderProps {
  /**
   * Главный заголовок страницы (`<h1>`).
   */
  title: string
  /**
   * Поясняющий подзаголовок или описание раздела.
   */
  description?: string | undefined
  /**
   * Явный слот для навигационной цепочки. Если не передан и `showBreadcrumbs = true`,
   * цепочка строится автоматически через `<Breadcrumbs />`.
   */
  breadcrumbs?: ReactNode | undefined
  /**
   * Показывать ли автоматическую навигационную цепочку `Breadcrumbs` на вложенных маршрутах.
   * @default true
   */
  showBreadcrumbs?: boolean | undefined
  /**
   * Переопределение названия последнего элемента автоматических хлебных крошек.
   */
  breadcrumbCurrentLabel?: string | undefined
  /**
   * Слот справа для кнопок целевых действий страницы.
   */
  actions?: ReactNode | undefined
  className?: string | undefined
}

/**
 * Верхний заголовок страницы с главным `<h1>`, опциональным описанием,
 * навигационной цепочкой (Breadcrumbs) и слотом для кнопок действий.
 * @param {PageHeaderProps} props - Параметры компонента.
 * @example
 * <PageHeader
 *   title="Каталог объединений"
 *   description="Выберите студенческий клуб по интересам и подайте заявку на вступление."
 *   actions={<Button variant="primary">Создать объединение</Button>}
 * />
 */
function PageHeader(props: PageHeaderProps) {
  const {
    title,
    description,
    breadcrumbs,
    showBreadcrumbs = true,
    breadcrumbCurrentLabel,
    actions,
    className,
  } = props

  const resolvedBreadcrumbs =
    breadcrumbs !== undefined ? (
      breadcrumbs
    ) : showBreadcrumbs ? (
      <Breadcrumbs currentLabel={breadcrumbCurrentLabel ?? title} />
    ) : null

  return (
    <header className={clsx(styles['page-header'], className)}>
      {resolvedBreadcrumbs}

      <div className={styles['page-header__main']}>
        <div className={styles['page-header__content']}>
          <h1 className={styles['page-header__title']}>{title}</h1>
          {description && (
            <p className={styles['page-header__description']}>{description}</p>
          )}
        </div>

        {actions && (
          <div className={styles['page-header__actions']}>{actions}</div>
        )}
      </div>
    </header>
  )
}

export default PageHeader
