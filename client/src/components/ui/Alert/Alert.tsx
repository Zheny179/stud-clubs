import styles from './Alert.module.scss'
import { Icon } from '@components/ui/Icon'
import { IconButton } from '@components/ui/IconButton'
import clsx from 'clsx'
import { X } from 'lucide-react'
import type { ReactElement, ReactNode, SVGProps } from 'react'

export type AlertVariant = 'info' | 'success' | 'warning' | 'danger'

export interface AlertProps {
  variant?: AlertVariant | undefined
  title?: string | undefined
  children: ReactNode
  icon?: ReactElement<SVGProps<SVGSVGElement>> | undefined
  actions?: ReactNode | undefined
  onClose?: (() => void) | undefined
  closeLabel?: string | undefined
  className?: string | undefined
}

/**
 * Информационный блок или сообщение об ошибке.
 * Использует `role="alert"` для предупреждений и ошибок и `role="status"`
 * для информационных и успешных уведомлений.
 * @param {AlertProps} props - Параметры компонента.
 * @param {AlertVariant} [props.variant] - Семантический вариант оформления (`info`, `success`, `warning`, `danger`).
 * @param {string} [props.title] - Заголовок уведомления.
 * @param {ReactNode} props.children - Основной текст или содержимое уведомления.
 * @param {ReactElement<SVGProps<SVGSVGElement>>} [props.icon] - Необязательная иконка слева.
 * @param {ReactNode} [props.actions] - Слот для дополнительных кнопок действий.
 * @param {() => void} [props.onClose] - Обработчик закрытия уведомления (при передаче отображается кнопка закрытия).
 * @param {string} [props.closeLabel] - Доступное имя кнопки закрытия.
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <Alert variant="danger" title="Не удалось отправить заявку">
 *   Проверьте подключение к сети и попробуйте снова.
 * </Alert>
 */
function Alert(props: AlertProps) {
  const {
    variant = 'info',
    title,
    children,
    icon,
    actions,
    onClose,
    closeLabel = 'Закрыть уведомление',
    className,
  } = props

  const isUrgent = variant === 'danger' || variant === 'warning'

  return (
    <div
      role={isUrgent ? 'alert' : 'status'}
      aria-live={isUrgent ? 'assertive' : 'polite'}
      className={clsx(styles.alert, styles[`alert--${variant}`], className)}
    >
      {icon && <Icon className={styles.alert__icon}>{icon}</Icon>}

      <div className={styles.alert__body}>
        {title && <p className={styles.alert__title}>{title}</p>}
        <div className={styles.alert__content}>{children}</div>
        {actions && <div className={styles.alert__actions}>{actions}</div>}
      </div>

      {onClose && (
        <IconButton
          icon={<X />}
          aria-label={closeLabel}
          variant="ghost"
          size="sm"
          onClick={onClose}
          className={styles.alert__close}
        />
      )}
    </div>
  )
}

export default Alert
