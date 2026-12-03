import { Icon } from '@components/ui/Icon'
import styles from './TextField.module.scss'
import clsx from 'clsx'
import {
  useId,
  useState,
  type ChangeEvent,
  type InputHTMLAttributes,
  type ReactElement,
  type Ref,
  type SVGProps,
} from 'react'

export interface TextFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'disabled' | 'className'
> {
  ref?: Ref<HTMLInputElement> | undefined
  label: string
  hint?: string | undefined
  error?: string | undefined
  isDisabled?: boolean | undefined
  isLoading?: boolean | undefined
  showCounter?: boolean | undefined
  isLabelHidden?: boolean | undefined
  leadingIcon?: ReactElement<SVGProps<SVGSVGElement>> | undefined
  trailingIcon?: ReactElement<SVGProps<SVGSVGElement>> | undefined
  className?: string | undefined
  inputClassName?: string | undefined
}

/**
 * Однострочное текстовое поле ввода с поддержкой 7 состояний по ДИ-06
 * (обычное, наведение, фокус, нажатие, отключено, загрузка, ошибка),
 * доступной привязки `<label>` / ошибки и опционального счётчика символов.
 * @param {TextFieldProps} props - Параметры компонента.
 * @param {Ref<HTMLInputElement>} [props.ref] - Ссылка на DOM-элемент `<input>`.
 * @param {string} [props.id] - Пользовательский идентификатор поля (если не передан, генерируется через `useId()`).
 * @param {string} props.label - Текстовая подпись поля.
 * @param {string} [props.hint] - Вспомогательная подсказка под полем ввода.
 * @param {string} [props.error] - Сообщение об ошибке валидации (переводит поле в состояние ошибки и связывается через `aria-describedby`).
 * @param {string | number | string[]} [props.value] - Значение поля в управляемом режиме.
 * @param {string | number | string[]} [props.defaultValue] - Начальное значение поля в неуправляемом режиме.
 * @param {number} [props.maxLength] - Максимально допустимое количество символов.
 * @param {boolean} [props.required] - Отмечает поле как обязательное (добавляет визуальный индикатор `*`).
 * @param {boolean} [props.isDisabled] - Блокирует поле ввода.
 * @param {boolean} [props.isLoading] - Переводит поле в состояние загрузки с индикатором (`aria-busy="true"`) и блокирует ввод.
 * @param {boolean} [props.showCounter] - Отображает счётчик введённых символов (`текущая длина / maxLength`, требует заданного `maxLength`).
 * @param {boolean} [props.isLabelHidden] - Визуально скрывает `<label>`, оставляя его доступным для скринридеров.
 * @param {ReactElement<SVGProps<SVGSVGElement>>} [props.leadingIcon] - Иконка слева внутри поля ввода.
 * @param {ReactElement<SVGProps<SVGSVGElement>>} [props.trailingIcon] - Иконка справа внутри поля ввода (скрывается при `isLoading`).
 * @param {string} [props.className] - Дополнительный CSS-класс для корневого контейнера.
 * @param {string} [props.inputClassName] - Дополнительный CSS-класс для элемента `<input>`.
 * @param {(event: ChangeEvent<HTMLInputElement>) => void} [props.onChange] - Обработчик изменения значения.
 * @example
 * <TextField
 *   label="Название объединения"
 *   placeholder="Введите название..."
 *   maxLength={80}
 *   showCounter
 *   required
 * />
 */
function TextField(props: TextFieldProps) {
  const {
    ref,
    id,
    label,
    hint,
    error,
    value,
    defaultValue,
    maxLength,
    required = false,
    isDisabled = false,
    isLoading = false,
    showCounter = false,
    isLabelHidden = false,
    leadingIcon,
    trailingIcon,
    className,
    inputClassName,
    onChange,
    ...rest
  } = props

  const generatedId = useId()
  const fieldId = id ?? generatedId
  const hintId = `${fieldId}-hint`
  const errorId = `${fieldId}-error`

  const [internalLength, setInternalLength] = useState(() => {
    const initial = value ?? defaultValue ?? ''
    return String(initial).length
  })

  const currentLength =
    value !== undefined ? String(value).length : internalLength

  const hasError = Boolean(error)
  const isBlocked = isDisabled || isLoading
  const shouldShowCounter = showCounter && maxLength !== undefined

  const describedByIds = [
    hasError ? errorId : undefined,
    hint ? hintId : undefined,
  ]
    .filter(Boolean)
    .join(' ')

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (value === undefined) {
      setInternalLength(event.target.value.length)
    }
    onChange?.(event)
  }

  return (
    <div
      className={clsx(
        styles['text-field'],
        hasError && styles['is-error'],
        isLoading && styles['is-loading'],
        isDisabled && styles['is-disabled'],
        className
      )}
    >
      <label
        htmlFor={fieldId}
        className={clsx(
          styles['text-field__label'],
          isLabelHidden && styles['text-field__label--hidden']
        )}
      >
        <span>{label}</span>
        {required && (
          <span
            className={styles['text-field__required']}
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      <div className={styles['text-field__control']}>
        {leadingIcon && (
          <Icon className={styles['text-field__icon']}>{leadingIcon}</Icon>
        )}

        <input
          {...rest}
          ref={ref}
          id={fieldId}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          required={required}
          disabled={isBlocked}
          aria-invalid={hasError || undefined}
          aria-busy={isLoading || undefined}
          aria-describedby={describedByIds || undefined}
          className={clsx(styles['text-field__input'], inputClassName)}
          onChange={handleChange}
        />

        {isLoading ? (
          <span
            className={styles['text-field__loader']}
            aria-hidden="true"
          />
        ) : (
          trailingIcon && (
            <Icon className={styles['text-field__icon']}>{trailingIcon}</Icon>
          )
        )}
      </div>

      {(hasError || hint || shouldShowCounter) && (
        <div className={styles['text-field__footer']}>
          <div className={styles['text-field__messages']}>
            {hasError && (
              <p
                id={errorId}
                role="alert"
                className={styles['text-field__error']}
              >
                {error}
              </p>
            )}
            {hint && (
              <p
                id={hintId}
                className={styles['text-field__hint']}
              >
                {hint}
              </p>
            )}
          </div>

          {shouldShowCounter && (
            <span
              className={styles['text-field__counter']}
              aria-live="polite"
            >
              {currentLength}/{maxLength}
            </span>
          )}
        </div>
      )}
    </div>
  )
}

export default TextField
