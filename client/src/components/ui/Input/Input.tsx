import styles from './Input.module.scss'
import clsx from 'clsx'
import { type ComponentPropsWithoutRef, forwardRef } from 'react'

interface InputProps extends ComponentPropsWithoutRef<'input'> {
  ariaLabel?: string
}

/**
 * Базовое текстовое поле ввода.
 *
 * @param props Свойства компонента и стандартные атрибуты `HTMLInputElement`.
 * @returns Элемент `input`.
 */
const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      type = 'text',
      ariaLabel,
      'aria-label': nativeAriaLabel,
      ...rest
    },
    ref
  ) => {
    return (
      <input
        ref={ref}
        type={type}
        className={clsx(styles.input, className)}
        aria-label={ariaLabel ?? nativeAriaLabel}
        {...rest}
      />
    )
  }
)

Input.displayName = 'Input'

export default Input
