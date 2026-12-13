import styles from './PublicLayout.module.scss'
import { TopBar } from '@/components/widgets/TopBar'
import { Outlet, useLocation } from 'react-router'
import { Footer } from '@/components/widgets/Footer'
import { SkipLink } from '@/components/ui/SkipLink'
import { getRouteByPath } from '@/app/routes'
import { PageHeaderProvider, usePageHeaderConfig } from '@hooks/usePageHeader'
import { useDocumentTitle } from '@hooks/useDocumentTitle'
import { PageHeader } from '@components/ui/PageHeader'
import { useCurrentUser, useLogout } from '@/api/auth'

/**
 * Внутреннее содержимое публичной раскладки, подписанное на контекст `PageHeaderProvider`.
 */
function PublicLayoutContent() {
  const { pathname } = useLocation()
  const activeRoute = getRouteByPath(pathname)
  const headerConfig = usePageHeaderConfig()
  const { data } = useCurrentUser()
  const onLogout = useLogout()

  const resolvedTitle = headerConfig.title ?? activeRoute?.title
  useDocumentTitle(resolvedTitle)

  const isCustomHeroPage =
    activeRoute?.path === '/' || activeRoute?.path === '*'

  const shouldRenderPageHeader =
    Boolean(resolvedTitle) && !isCustomHeroPage && !headerConfig.hidden

  return (
    <div className={styles['public-layout']}>
      <SkipLink />
      <TopBar
        role={data?.role}
        onLogout={onLogout}
      />

      <main
        id="main-content"
        className={styles['public-layout__content']}
        tabIndex={-1}
      >
        {shouldRenderPageHeader && resolvedTitle && (
          <PageHeader
            title={resolvedTitle}
            description={headerConfig.description}
            actions={headerConfig.actions}
            breadcrumbs={headerConfig.breadcrumbs}
            showBreadcrumbs={headerConfig.showBreadcrumbs}
            breadcrumbCurrentLabel={headerConfig.breadcrumbCurrentLabel}
          />
        )}
        <Outlet />
      </main>

      <div
        id="toast-container"
        className={styles['public-layout__notifications']}
        aria-live="polite"
        aria-atomic="true"
      />

      <Footer />
    </div>
  )
}

/**
 * Раскладка для публичной зоны и страниц личного кабинета обучающегося.
 */
function PublicLayout() {
  return (
    <PageHeaderProvider>
      <PublicLayoutContent />
    </PageHeaderProvider>
  )
}

export default PublicLayout
