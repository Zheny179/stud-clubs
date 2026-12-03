import styles from './EmptyState.module.scss'
import { Icon } from '@components/ui/Icon'
import clsx from 'clsx'
import type { ReactElement, ReactNode, SVGProps } from 'react'

export interface EmptyStateProps {
  title: string
  description?: string | undefined
  icon?: ReactElement<SVGProps<SVGSVGElement>> | undefined
  action?: ReactNode | undefined
  className?: string | undefined
}

/**
 * Компонент пустого состояния для списков, каталогов и таблиц без данных.
 * @param {EmptyStateProps} props - Параметры компонента.
 * @param {string} props.title - Заголовок пустого состояния.
 * @param {string} [props.description] - Поясняющий текст, почему данных нет и что можно сделать.
 * @param {ReactElement<SVGProps<SVGSVGElement>>} [props.icon] - Декоративная иконка.
 * @param {ReactNode} [props.action] - Слот для кнопки целевого действия (например, сбросить фильтры или создать запись).
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <EmptyState
 *   icon={<SearchX />}
 *   title="Ничего не найдено"
 *   description="Попробуйте изменить поисковый запрос или сбросить фильтры."
 *   action={
 *   <Button
 *    variant="secondary"
 *    onClick={resetFilters}
 *   >
 *    Сбросить фильтры
 *   </Button>
 *   }
 * />
 */
function EmptyState(props: EmptyStateProps) {
  const { title, description, icon, action, className } = props

  return (
    <div className={clsx(styles['empty-state'], className)}>
      {icon && (
        <div
          className={styles['empty-state__icon-box']}
          aria-hidden="true"
        >
          <Icon className={styles['empty-state__icon']}>{icon}</Icon>
        </div>
      )}

      <div className={styles['empty-state__content']}>
        <h2 className={styles['empty-state__title']}>{title}</h2>
        {description && (
          <p className={styles['empty-state__description']}>{description}</p>
        )}
      </div>

      {action && <div className={styles['empty-state__action']}>{action}</div>}
    </div>
  )
}

export default EmptyState
