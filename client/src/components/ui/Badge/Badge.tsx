import styles from './Badge.module.scss'
import clsx from 'clsx'
import type { ReactNode } from 'react'

export type BadgeVariant =
  | 'neutral'
  | 'accent'
  | 'success'
  | 'warning'
  | 'danger'
  | 'info'

export type BadgeSize = 'sm' | 'md'

export interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant | undefined
  size?: BadgeSize | undefined
  showDot?: boolean | undefined
  className?: string | undefined
}

/**
 * Компактный визуальный индикатор (бейдж) для отображения кодов, ролей, тегов и статусов.
 * @param {BadgeProps} props - Параметры компонента.
 * @param {ReactNode} props.children - Текст или содержимое бейджа.
 * @param {BadgeVariant} [props.variant] - Цветовой вариант оформления.
 * @param {BadgeSize} [props.size] - Размер бейджа.
 * @param {boolean} [props.showDot] - Отображает декоративную цветную точку перед текстом.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <Badge variant="accent" size="sm">П-01</Badge>
 * <Badge variant="success" showDot>Набор открыт</Badge>
 */
function Badge(props: BadgeProps) {
  const {
    children,
    variant = 'neutral',
    size = 'md',
    showDot = false,
    className,
  } = props

  return (
    <span
      className={clsx(
        styles.badge,
        styles[`badge--${variant}`],
        styles[`badge--${size}`],
        className
      )}
    >
      {showDot && (
        <span
          className={styles.badge__dot}
          aria-hidden="true"
        />
      )}
      <span className={styles.badge__label}>{children}</span>
    </span>
  )
}

export default Badge
