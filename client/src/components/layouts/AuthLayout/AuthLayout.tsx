import { getRouteByPath } from '@/app/routes'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Logo } from '@/components/ui/Logo'
import { SkipLink } from '@/components/ui/SkipLink'
import { useDocumentTitle } from '@hooks/useDocumentTitle'
import { PageHeaderProvider, usePageHeaderConfig } from '@hooks/usePageHeader'
import { Navigate, Outlet, useLocation } from 'react-router'
import styles from './AuthLayout.module.scss'
import { useCurrentUser } from '@/api/auth'

/**
 * Внутреннее содержимое центрированной раскладки аутентификации (А-01, НМ-02, НМ-03).
 * @returns {JSX.Element} Отрисованная раскладка авторизации.
 */
function AuthLayoutContent() {
  const { pathname } = useLocation()
  const activeRoute = getRouteByPath(pathname)
  const headerConfig = usePageHeaderConfig()
  const { data } = useCurrentUser()

  const resolvedTitle = headerConfig.title ?? activeRoute?.title
  useDocumentTitle(resolvedTitle)

  if (data?.accountId) {
    return <Navigate to={import.meta.env.BASE_URL} />
  }

  return (
    <div className={styles['auth-layout']}>
      <SkipLink />

      <main
        id="main-content"
        className={styles['auth-layout__content']}
        tabIndex={-1}
      >
        <div className={styles['auth-layout__header']}>
          <Logo isText />
        </div>

        {headerConfig.breadcrumbs ??
          (headerConfig.showBreadcrumbs !== false && (
            <Breadcrumbs currentLabel={headerConfig.breadcrumbCurrentLabel} />
          ))}

        <div className={styles['auth-layout__card']}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

/**
 * Центрированная раскладка для страницы аутентификации (А-01).
 * @returns {JSX.Element} Раскладка, обёрнутая в `PageHeaderProvider`.
 */
function AuthLayout() {
  return (
    <PageHeaderProvider>
      <AuthLayoutContent />
    </PageHeaderProvider>
  )
}

export default AuthLayout
