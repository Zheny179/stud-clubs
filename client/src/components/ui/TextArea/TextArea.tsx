import styles from './TextArea.module.scss'
import clsx from 'clsx'
import {
  useId,
  useState,
  type ChangeEvent,
  type Ref,
  type TextareaHTMLAttributes,
} from 'react'

export interface TextAreaProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'disabled' | 'className'
> {
  ref?: Ref<HTMLTextAreaElement> | undefined
  label: string
  hint?: string | undefined
  error?: string | undefined
  isDisabled?: boolean | undefined
  isLoading?: boolean | undefined
  showCounter?: boolean | undefined
  isLabelHidden?: boolean | undefined
  className?: string | undefined
  textareaClassName?: string | undefined
}

/**
 * Многострочное текстовое поле ввода с поддержкой 7 состояний по ДИ-06
 * (обычное, наведение, фокус, нажатие, отключено, загрузка, ошибка),
 * доступной привязки `<label>` / ошибки и опционального счётчика символов.
 * @param {TextAreaProps} props - Параметры компонента.
 * @param {Ref<HTMLTextAreaElement>} [props.ref] - Ссылка на DOM-элемент `<textarea>`.
 * @param {string} [props.id] - Пользовательский идентификатор поля (если не передан, генерируется через `useId()`).
 * @param {string} props.label - Текстовая подпись поля.
 * @param {string} [props.hint] - Вспомогательная подсказка под полем ввода.
 * @param {string} [props.error] - Сообщение об ошибке валидации (переводит поле в состояние ошибки и связывается через `aria-describedby`).
 * @param {string | number | string[]} [props.value] - Значение поля в управляемом режиме.
 * @param {string | number | string[]} [props.defaultValue] - Начальное значение поля в неуправляемом режиме.
 * @param {number} [props.maxLength] - Максимально допустимое количество символов.
 * @param {number} [props.rows] - Начальное количество видимых строк текста.
 * @param {boolean} [props.required] - Отмечает поле как обязательное (добавляет визуальный индикатор `*`).
 * @param {boolean} [props.isDisabled] - Блокирует поле ввода.
 * @param {boolean} [props.isLoading] - Переводит поле в состояние загрузки с индикатором (`aria-busy="true"`) и блокирует ввод.
 * @param {boolean} [props.showCounter] - Отображает счётчик введённых символов (`текущая длина / maxLength`, требует заданного `maxLength`).
 * @param {boolean} [props.isLabelHidden] - Визуально скрывает `<label>`, оставляя его доступным для скринридеров.
 * @param {string} [props.className] - Дополнительный CSS-класс для корневого контейнера.
 * @param {string} [props.textareaClassName] - Дополнительный CSS-класс для элемента `<textarea>`.
 * @param {(event: ChangeEvent<HTMLTextAreaElement>) => void} [props.onChange] - Обработчик изменения значения.
 * @example
 * <TextArea
 *   label="Описание деятельности"
 *   placeholder="Расскажите о планах и мероприятиях клуба..."
 *   maxLength={500}
 *   showCounter
 *   rows={5}
 * />
 */
function TextArea(props: TextAreaProps) {
  const {
    ref,
    id,
    label,
    hint,
    error,
    value,
    defaultValue,
    maxLength,
    rows = 4,
    required = false,
    isDisabled = false,
    isLoading = false,
    showCounter = false,
    isLabelHidden = false,
    className,
    textareaClassName,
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

  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => {
    if (value === undefined) {
      setInternalLength(event.target.value.length)
    }
    onChange?.(event)
  }

  return (
    <div
      className={clsx(
        styles['text-area'],
        hasError && styles['is-error'],
        isLoading && styles['is-loading'],
        isDisabled && styles['is-disabled'],
        className
      )}
    >
      <label
        htmlFor={fieldId}
        className={clsx(
          styles['text-area__label'],
          isLabelHidden && styles['text-area__label--hidden']
        )}
      >
        <span>{label}</span>
        {required && (
          <span
            className={styles['text-area__required']}
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      <div className={styles['text-area__control']}>
        <textarea
          {...rest}
          ref={ref}
          id={fieldId}
          rows={rows}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          required={required}
          disabled={isBlocked}
          aria-invalid={hasError || undefined}
          aria-busy={isLoading || undefined}
          aria-describedby={describedByIds || undefined}
          className={clsx(styles['text-area__input'], textareaClassName)}
          onChange={handleChange}
        />

        {isLoading && (
          <span
            className={styles['text-area__loader']}
            aria-hidden="true"
          />
        )}
      </div>

      {(hasError || hint || shouldShowCounter) && (
        <div className={styles['text-area__footer']}>
          <div className={styles['text-area__messages']}>
            {hasError && (
              <p
                id={errorId}
                role="alert"
                className={styles['text-area__error']}
              >
                {error}
              </p>
            )}
            {hint && (
              <p
                id={hintId}
                className={styles['text-area__hint']}
              >
                {hint}
              </p>
            )}
          </div>

          {shouldShowCounter && (
            <span
              className={styles['text-area__counter']}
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

export default TextArea
