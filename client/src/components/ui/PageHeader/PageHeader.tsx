import styles from './PageHeader.module.scss'
import clsx from 'clsx'
import type { ReactNode } from 'react'

export interface PageHeaderProps {
  title: string
  description?: string | undefined
  breadcrumbs?: ReactNode | undefined
  actions?: ReactNode | undefined
  className?: string | undefined
}

/**
 * Верхний заголовок страницы с главным `<h1>`, опциональным описанием,
 * слотом для навигационной цепочки (Breadcrumbs) и слотом для кнопок действий.
 * @param {PageHeaderProps} props - Параметры компонента.
 * @param {string} props.title - Главный заголовок страницы (`<h1>`).
 * @param {string} [props.description] - Поясняющий подзаголовок или описание раздела.
 * @param {ReactNode} [props.breadcrumbs] - Слот над заголовком для компонента `Breadcrumbs`.
 * @param {ReactNode} [props.actions] - Слот справа для кнопок целевых действий страницы.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <PageHeader
 *   title="Каталог объединений"
 *   description="Выберите студенческий клуб по интересам и подайте заявку на вступление."
 *   actions={<Button variant="primary">Создать объединение</Button>}
 * />
 */
function PageHeader(props: PageHeaderProps) {
  const { title, description, breadcrumbs, actions, className } = props

  return (
    <header className={clsx(styles['page-header'], className)}>
      {breadcrumbs && (
        <div className={styles['page-header__breadcrumbs']}>{breadcrumbs}</div>
      )}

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
