import { getRouteByPath } from '@/app/routes'
import { SkipLink } from '@/components/ui/SkipLink'
import { SideNav } from '@/components/widgets/SideNav'
import { TopBar } from '@/components/widgets/TopBar'
import { PageHeader } from '@components/ui/PageHeader'
import { useDocumentTitle } from '@hooks/useDocumentTitle'
import { PageHeaderProvider, usePageHeaderConfig } from '@hooks/usePageHeader'
import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import styles from './WorkspaceLayout.module.scss'
import { useCurrentUser, useLogout } from '@/api/auth'
import { ADMIN_NAV_ITEMS, LEADER_NAV_ITEMS } from '@/constants/workspaceLayout'

/**
 * Внутреннее содержимое раскладки рабочих зон руководителя (/lead/*) и администратора (/admin/*),
 * подписанное на контекст `PageHeaderProvider` (ДИ-10, НМ-02, НМ-03).
 * @returns {JSX.Element} Отрисованная рабочая раскладка.
 */
function WorkspaceLayoutContent() {
  const { pathname } = useLocation()
  const activeRoute = getRouteByPath(pathname)
  const headerConfig = usePageHeaderConfig()
  const [isSideNavOpen, setIsSideNavOpen] = useState(false)
  const { data } = useCurrentUser()
  const onLogout = useLogout()

  const resolvedTitle = headerConfig.title ?? activeRoute?.title
  useDocumentTitle(resolvedTitle)

  const isAdminZone = pathname.startsWith('/admin')
  const navItems = isAdminZone ? ADMIN_NAV_ITEMS : LEADER_NAV_ITEMS
  const role = data?.role
  const navAriaLabel = isAdminZone
    ? 'Навигация администратора'
    : 'Навигация руководителя клуба'

  const closeSideNav = useCallback(() => {
    setIsSideNavOpen(false)
  }, [])

  const toggleSideNav = useCallback(() => {
    setIsSideNavOpen((prev) => !prev)
  }, [])

  // Закрытие drawer по клавише Escape (ДИ-10)
  useEffect(() => {
    if (!isSideNavOpen) {
      return
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeSideNav()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isSideNavOpen, closeSideNav])

  // Блокировка прокрутки страницы при открытом мобильном drawer
  useEffect(() => {
    if (isSideNavOpen) {
      document.documentElement.classList.add('is-lock')
    } else {
      document.documentElement.classList.remove('is-lock')
    }

    return () => {
      document.documentElement.classList.remove('is-lock')
    }
  }, [isSideNavOpen])

  // Автоматическое закрытие drawer при переходе на десктоп >= 1024px
  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)')

    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches && isSideNavOpen) {
        closeSideNav()
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange)
    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [isSideNavOpen, closeSideNav])

  return (
    <div className={styles['workspace-layout']}>
      <SkipLink />

      <TopBar
        role={role}
        showSearch={false}
        isWorkspace
        isSideNavOpen={isSideNavOpen}
        onToggleSideNav={toggleSideNav}
        onLogout={onLogout}
      />

      <div className={styles['workspace-layout__body']}>
        <SideNav
          items={navItems}
          ariaLabel={navAriaLabel}
          isOpen={isSideNavOpen}
          onClose={closeSideNav}
        />

        <main
          id="main-content"
          className={styles['workspace-layout__content']}
          tabIndex={-1}
        >
          {!headerConfig.hidden && resolvedTitle && (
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
      </div>

      <div
        id="toast-container"
        className={styles['workspace-layout__notifications']}
        aria-live="polite"
        aria-atomic="true"
      />
    </div>
  )
}

/**
 * Раскладка рабочих зон руководителя (/lead/*) и администратора (/admin/*)
 * с фиксированной боковой панелью 264 px и компактной плотностью (ДИ-10).
 * @returns {JSX.Element} Раскладка, обёрнутая в `PageHeaderProvider`.
 */
function WorkspaceLayout() {
  return (
    <PageHeaderProvider>
      <WorkspaceLayoutContent />
    </PageHeaderProvider>
  )
}

export default WorkspaceLayout
