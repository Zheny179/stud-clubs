import { createContext, useContext, useEffect, type ReactNode } from 'react'

export interface PageHeaderConfig {
  title?: string | undefined
  description?: string | undefined
  actions?: ReactNode | undefined
  breadcrumbs?: ReactNode | undefined
  showBreadcrumbs?: boolean | undefined
  breadcrumbCurrentLabel?: string | undefined
  hidden?: boolean | undefined
}

export interface PageHeaderContextValue {
  config: PageHeaderConfig
  setConfig: (nextConfig: PageHeaderConfig) => void
}

export const PageHeaderContext = createContext<PageHeaderContextValue | null>(
  null
)

/**
 * Возвращает текущую конфигурацию `PageHeader` из контекста раскладки.
 * @returns {PageHeaderConfig} Текущие настройки шапки страницы.
 */
export function usePageHeaderConfig(): PageHeaderConfig {
  return useContext(PageHeaderContext)?.config ?? {}
}

/**
 * Позволяет странице переопределить заголовок, описание, действия или скрыть
 * встроенный в раскладку `PageHeader` (при размонтировании настройки сбрасываются).
 * @param {PageHeaderConfig} nextConfig - Параметры шапки для текущей страницы.
 * @example
 * useSetPageHeader({
 *   title: club.name,
 *   description: club.shortDescription,
 *   actions: <Button variant="primary">Подать заявку</Button>,
 * })
 */
export function useSetPageHeader(nextConfig: PageHeaderConfig): void {
  const context = useContext(PageHeaderContext)
  const {
    title,
    description,
    actions,
    breadcrumbs,
    showBreadcrumbs,
    breadcrumbCurrentLabel,
    hidden,
  } = nextConfig

  useEffect(() => {
    if (!context) {
      return
    }

    context.setConfig({
      title,
      description,
      actions,
      breadcrumbs,
      showBreadcrumbs,
      breadcrumbCurrentLabel,
      hidden,
    })

    return () => {
      context.setConfig({})
    }
  }, [
    context,
    title,
    description,
    actions,
    breadcrumbs,
    showBreadcrumbs,
    breadcrumbCurrentLabel,
    hidden,
  ])
}
