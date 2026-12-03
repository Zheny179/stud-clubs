import styles from './Card.module.scss'
import clsx from 'clsx'
import type { HTMLAttributes, ReactNode } from 'react'

export type CardPadding = 'none' | 'sm' | 'md' | 'lg'
export type CardElement = 'div' | 'article' | 'section' | 'li'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  as?: CardElement | undefined
  padding?: CardPadding | undefined
  isInteractive?: boolean | undefined
  children: ReactNode
  className?: string | undefined
}

/**
 * Универсальный контейнер-карточка для группировки контента.
 * Поддерживает выбор HTML-тега, настройку внутренних отступов
 * и интерактивное состояние при наведении/фокусе.
 * @param {CardProps} props - Параметры компонента.
 * @param {CardElement} [props.as] - Семантический HTML-тег корневого элемента (`div`, `article`, `section`, `li`).
 * @param {CardPadding} [props.padding] - Размер внутренних отступов (`none`, `sm`, `md`, `lg`).
 * @param {boolean} [props.isInteractive] - Включает визуальный отклик при наведении и фокусе.
 * @param {ReactNode} props.children - Содержимое карточки.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <Card as="article" isInteractive>
 *   <h2>Студенческий киберспортивный клуб</h2>
 * </Card>
 */
function Card(props: CardProps) {
  const {
    as: Component = 'div',
    padding = 'md',
    isInteractive = false,
    children,
    className,
    ...rest
  } = props

  return (
    <Component
      {...rest}
      className={clsx(
        styles.card,
        styles[`card--padding-${padding}`],
        isInteractive && styles['card--interactive'],
        className
      )}
    >
      {children}
    </Component>
  )
}

export default Card
