import { useEffect, useRef } from 'react'

const DEFAULT_TITLE_SUFFIX = 'StudClubs'

export interface UseDocumentTitleOptions {
  /**
   * Суффикс названия приложения, добавляемый через тире.
   * Передайте `false`, чтобы вывести заголовок без суффикса.
   * @default 'StudClubs'
   */
  suffix?: string | false | undefined
  /**
   * Восстанавливать ли предыдущий `document.title` при размонтировании компонента.
   * @default true
   */
  restoreOnUnmount?: boolean | undefined
}

/**
 * Устанавливает уникальный заголовок вкладки браузера для текущей страницы (НМ-02) и восстанавливает предыдущее значение при размонтировании компонента.
 * @param {string | undefined} title - Заголовок текущей страницы.
 * @param {UseDocumentTitleOptions} [options] - Дополнительные параметры форматирования и восстановления.
 * @example
 * useDocumentTitle('Каталог объединений')
 * useDocumentTitle('Вход в систему', { suffix: false })
 */
export function useDocumentTitle(
  title: string | undefined,
  options?: UseDocumentTitleOptions | undefined
): void {
  const { suffix = DEFAULT_TITLE_SUFFIX, restoreOnUnmount = true } =
    options ?? {}

  const previousTitleRef = useRef<string | null>(null)

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    if (previousTitleRef.current === null) {
      previousTitleRef.current = document.title
    }

    const trimmedTitle = title?.trim()

    if (!trimmedTitle) {
      if (typeof suffix === 'string' && suffix.trim() !== '') {
        document.title = suffix
      }

      return
    }

    if (
      suffix === false ||
      suffix.trim() === '' ||
      trimmedTitle === suffix.trim()
    ) {
      document.title = trimmedTitle
    } else {
      document.title = `${trimmedTitle} — ${suffix.trim()}`
    }
  }, [title, suffix])

  useEffect(() => {
    return () => {
      if (
        restoreOnUnmount &&
        typeof document !== 'undefined' &&
        previousTitleRef.current !== null
      ) {
        document.title = previousTitleRef.current
      }
    }
  }, [restoreOnUnmount])
}
