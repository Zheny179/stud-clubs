import styles from './Spinner.module.scss'
import clsx from 'clsx'

export type SpinnerSize = 'sm' | 'md' | 'lg'

interface SpinnerProps {
  className?: string | undefined
  size?: SpinnerSize | undefined
  label?: string | undefined
}

/**
 * Индикатор загрузки (ДИ-07).
 * @param {SpinnerProps} props - Свойства компонента.
 * @returns {JSX.Element} Отрисованный индикатор загрузки.
 */
function Spinner(props: SpinnerProps) {
  const { className, size = 'md', label = 'Загрузка...' } = props

  return (
    <span
      role="status"
      aria-live="polite"
      className={clsx(styles.spinner, styles[`spinner--${size}`], className)}
    >
      <span
        className={styles.spinner__circle}
        aria-hidden="true"
      />
      <span className={styles['spinner__sr-only']}>{label}</span>
    </span>
  )
}

export default Spinner
