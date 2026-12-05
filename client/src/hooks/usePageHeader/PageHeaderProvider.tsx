import { useMemo, useState, type ReactNode } from 'react'
import { PageHeaderContext, type PageHeaderConfig } from './pageHeaderContext'

export interface PageHeaderProviderProps {
  children: ReactNode
}

/**
 * Провайдер состояния `PageHeader` внутри раскладки.
 * @param {PageHeaderProviderProps} props - Параметры компонента.
 * @param {ReactNode} props.children - Дочерние элементы внутри раскладки.
 * @returns {JSX.Element} Провайдер контекста `PageHeaderContext`.
 */
export function PageHeaderProvider(props: PageHeaderProviderProps) {
  const { children } = props
  const [config, setConfig] = useState<PageHeaderConfig>({})

  const value = useMemo(() => ({ config, setConfig }), [config])

  return (
    <PageHeaderContext.Provider value={value}>
      {children}
    </PageHeaderContext.Provider>
  )
}
