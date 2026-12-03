import styles from './IconButton.module.scss'
import { type ReactElement, type SVGProps } from 'react'
import clsx from 'clsx'
import { Button, type ButtonProps } from '@components/ui/Button'

export interface IconButtonProps extends Omit<
  ButtonProps,
  | 'children'
  | 'label'
  | 'isLabelHidden'
  | 'iconPosition'
  | 'icon'
  | 'aria-label'
> {
  icon: ReactElement<SVGProps<SVGSVGElement>>
  /** Обязательное доступное имя для скринридеров и всплывающей подсказки */
  'aria-label': string
  isRound?: boolean | undefined
}

/**
 * Компактная квадратная или круглая кнопка с иконкой и обязательным доступным именем
 * для скринридеров (поддерживает 7 состояний по ДИ-06 через базовый `Button`).
 * @param {IconButtonProps} props - Параметры компонента.
 * @param {ReactElement<SVGProps<SVGSVGElement>>} props.icon - Отображаемая SVG-иконка.
 * @param {string} props.aria-label - Обязательное текстовое описание действия кнопки для скринридеров и атрибута `title`.
 * @param {ButtonVariant} [props.variant] - Вариант визуального оформления (`primary`, `secondary`, `ghost`, `danger`).
 * @param {ButtonSize} [props.size] - Размер кнопки (`sm`, `md`, `lg`).
 * @param {boolean} [props.isRound] - Скругляет кнопку в идеальный круг (`border-radius: var(--border-radius-full)`).
 * @param {string} [props.className] - Дополнительный CSS-класс.
 * @example
 * <IconButton icon={<X />} aria-label="Закрыть модальное окно" variant="ghost" onClick={onClose} />
 * <IconButton icon={<Plus />} aria-label="Создать клуб" variant="primary" isRound />
 */
function IconButton(props: IconButtonProps) {
  const {
    icon,
    'aria-label': ariaLabel,
    variant = 'ghost',
    size = 'md',
    isRound = false,
    className,
    ...rest
  } = props

  return (
    <Button
      {...rest}
      icon={icon}
      variant={variant}
      size={size}
      label={ariaLabel}
      aria-label={ariaLabel}
      isLabelHidden
      className={clsx(
        styles['icon-button'],
        styles[`icon-button--size-${size}`],
        isRound && styles['icon-button--round'],
        className
      )}
    />
  )
}

export default IconButton
