import styles from './Button.module.scss'
import clsx from 'clsx'
import type { MouseEvent, ReactElement, ReactNode, SVGProps } from 'react'
import { Link } from 'react-router'
import { Icon } from '@/components/ui/Icon'
import { Spinner } from '@/components/ui/Spinner'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger'
export type ButtonLegacyMode = 'icon' | 'icon-filled' | 'burger-menu'
export type ButtonSize = 'sm' | 'md' | 'lg'

export interface ButtonProps {
  className?: string | undefined
  type?: 'button' | 'submit' | 'reset' | undefined
  href?: string | undefined
  to?: string | undefined
  label?: string | undefined
  children?: ReactNode | undefined
  variant?: ButtonVariant | undefined
  /** @deprecated Используйте `variant` (оставлено для обратной совместимости) */
  mode?: '' | ButtonVariant | ButtonLegacyMode | undefined
  size?: ButtonSize | undefined
  isDisabled?: boolean | undefined
  isLoading?: boolean | undefined
  hasError?: boolean | undefined
  icon?: ReactElement<SVGProps<SVGSVGElement>> | undefined
  iconPosition?: 'before' | 'after' | undefined
  target?: string | undefined
  isLabelHidden?: boolean | undefined
  'aria-label'?: string | undefined
  onClick?: (event: MouseEvent<HTMLElement>) => void | undefined
}

/**
 * Универсальный компонент кнопки с поддержкой 7 состояний по ДИ-06
 * (обычное, наведение, фокус, нажатие, отключено, загрузка, ошибка).
 * В зависимости от переданных пропсов рендерит стандартный `<button>`,
 * внешнюю ссылку `<a>` (при наличии `href`) или роутер-ссылку `<Link>` (при наличии `to`).
 * @param {ButtonProps} props - Параметры компонента.
 * @param {string} [props.className] - Дополнительный CSS-класс для стилизации.
 * @param {'button' | 'submit' | 'reset'} [props.type] - HTML-атрибут type (актуально только для `<button>`).
 * @param {string} [props.href] - URL для внешней ссылки (превращает кнопку в тег `<a>`).
 * @param {string} [props.to] - Маршрут для внутренней навигации (превращает кнопку в `<Link>` из react-router).
 * @param {string} [props.label] - Текст кнопки (также используется для `aria-label` и `title`, если текст скрыт).
 * @param {ReactNode} [props.children] - Дочернее содержимое кнопки (имеет приоритет над `label`).
 * @param {ButtonVariant} [props.variant] - Основной вариант оформления (`primary`, `secondary`, `ghost`, `danger`).
 * @param {ButtonVariant | ButtonLegacyMode} [props.mode] - Устаревший алиас оформления (для обратной совместимости с `icon`, `icon-filled`, `burger-menu`).
 * @param {ButtonSize} [props.size] - Размер кнопки (`sm`, `md`, `lg`).
 * @param {boolean} [props.isDisabled] - Блокирует кнопку или ссылку.
 * @param {boolean} [props.isLoading] - Переводит кнопку в состояние загрузки со спиннером (`aria-busy="true"`) и блокирует клики.
 * @param {boolean} [props.hasError] - Визуально выделяет состояние ошибки (`aria-invalid="true"`).
 * @param {boolean} [props.isSquare] - Делает кнопку квадратной (`width === height`, используется в `IconButton`).
 * @param {ReactElement<SVGProps<SVGSVGElement>>} [props.icon] - Элемент иконки.
 * @param {'before' | 'after'} [props.iconPosition] - Расположение иконки относительно текста.
 * @param {string} [props.target] - HTML-атрибут target для внешней ссылки (например, `'_blank'`).
 * @param {boolean} [props.isLabelHidden] - Визуально скрывает текст, оставляя его доступным для скринридеров.
 * @param {string} [props.aria-label] - Явное доступное имя кнопки для скринридеров.
 * @param {(event: MouseEvent<HTMLElement>) => void} [props.onClick] - Обработчик события клика.
 * @returns {JSX.Element} Отрисованная кнопка или ссылка.
 * @example
 * <Button variant="primary" size="md" onClick={handleSubmit}>Отправить</Button>
 * <Button to="/profile" variant="secondary" icon={<UserIcon />}>Профиль</Button>
 */
function Button(props: ButtonProps) {
  const {
    className,
    type = 'button',
    href,
    to,
    label,
    children,
    variant,
    mode,
    size = 'md',
    isDisabled = false,
    isLoading = false,
    hasError = false,
    icon,
    iconPosition = 'before',
    target,
    isLabelHidden = false,
    'aria-label': ariaLabelProp,
    onClick,
  } = props

  const resolvedAppearance = variant ?? (mode || 'primary')
  const isBlocked = isDisabled || isLoading
  const textContent = children ?? label
  const accessibleName =
    ariaLabelProp ?? (isLabelHidden && label ? label : undefined)

  const title = isLabelHidden ? label : undefined

  const handleClick = (event: MouseEvent<HTMLElement>) => {
    if (isBlocked) {
      event.preventDefault()
      return
    }
    onClick?.(event)
  }

  const commonProps = {
    className: clsx(
      styles.button,
      styles[`button--${resolvedAppearance}`],
      styles[`button--size-${size}`],
      isDisabled && styles['is-disabled'],
      isLoading && styles['is-loading'],
      hasError && styles['is-error'],
      className
    ),
    title,
    'aria-label': accessibleName,
    'aria-busy': isLoading || undefined,
    'aria-invalid': hasError || undefined,
    onClick: handleClick,
  }

  const iconElement = icon && (
    <Icon className={styles.button__icon}>{icon}</Icon>
  )

  const content = (
    <>
      {isLoading && (
        <Spinner
          size="sm"
          className={styles.button__spinner}
        />
      )}
      {!isLoading && iconPosition === 'before' && iconElement}
      {!isLabelHidden && textContent && (
        <span className={styles.button__label}>{textContent}</span>
      )}
      {!isLoading && iconPosition === 'after' && iconElement}
    </>
  )

  if (to !== undefined) {
    return (
      <Link
        {...commonProps}
        to={isBlocked ? '#' : to}
        aria-disabled={isBlocked || undefined}
        tabIndex={isBlocked ? -1 : undefined}
      >
        {content}
      </Link>
    )
  }

  if (href !== undefined) {
    return (
      <a
        {...commonProps}
        href={isBlocked ? undefined : href}
        target={target}
        rel={target === '_blank' ? 'noopener noreferrer' : undefined}
        aria-disabled={isBlocked || undefined}
        tabIndex={isBlocked ? -1 : undefined}
      >
        {content}
      </a>
    )
  }

  return (
    <button
      {...commonProps}
      type={type}
      disabled={isBlocked}
    >
      {content}
    </button>
  )
}

export default Button
