import styles from './Skeleton.module.scss'
import clsx from 'clsx'

export type SkeletonVariant = 'text' | 'rect' | 'circle'

export interface SkeletonProps {
  variant?: SkeletonVariant | undefined
  lines?: number | undefined
  className?: string | undefined
}

/**
 * Плейсхолдер состояния загрузки контента.
 * Скрыт от скринридеров (`aria-hidden="true"`), поддерживает несколько строк текста,
 * прямоугольные блоки и круглые аватары.
 * @param {SkeletonProps} props - Параметры компонента.
 * @param {SkeletonVariant} [props.variant] - Форма скелетона.
 * @param {number} [props.lines] - Количество строк.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <Skeleton variant="text" lines={3} />
 * <Skeleton variant="rect" />
 * <Skeleton variant="circle" />
 */
function Skeleton(props: SkeletonProps) {
  const { variant = 'text', lines = 1, className } = props

  if (variant === 'text' && lines > 1) {
    return (
      <div
        className={clsx(styles['skeleton-group'], className)}
        aria-hidden="true"
      >
        {Array.from({ length: lines }, (_, index) => {
          const isLastLine = index === lines - 1

          return (
            <span
              key={index}
              className={clsx(
                styles.skeleton,
                styles['skeleton--text'],
                isLastLine && styles['skeleton--short']
              )}
            />
          )
        })}
      </div>
    )
  }

  return (
    <span
      aria-hidden="true"
      className={clsx(
        styles.skeleton,
        styles[`skeleton--${variant}`],
        className
      )}
    />
  )
}

export default Skeleton
