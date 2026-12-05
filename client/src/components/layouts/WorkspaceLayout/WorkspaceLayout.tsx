import { getRouteByPath } from '@/app/routes'
import { SkipLink } from '@/components/ui/SkipLink'
import { SideNav, type SideNavItem } from '@/components/widgets/SideNav'
import { TopBar } from '@/components/widgets/TopBar'
import { PageHeader } from '@components/ui/PageHeader'
import { useDocumentTitle } from '@hooks/useDocumentTitle'
import { PageHeaderProvider, usePageHeaderConfig } from '@hooks/usePageHeader'
import {
  Building2,
  FileSpreadsheet,
  FolderTree,
  GraduationCap,
  History,
  Inbox,
  LayoutDashboard,
  Settings,
  ShieldAlert,
  Tags,
  UserCheck,
  Users,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { Outlet, useLocation } from 'react-router'
import styles from './WorkspaceLayout.module.scss'

const LEADER_NAV_ITEMS: readonly SideNavItem[] = [
  {
    to: '/lead',
    label: 'Панель руководителя',
    icon: <LayoutDashboard />,
    end: true,
  },
  {
    to: '/lead/club',
    label: 'Сведения о клубе',
    icon: <Settings />,
  },
  {
    to: '/lead/applications',
    label: 'Заявки клуба',
    icon: <Inbox />,
  },
  {
    to: '/lead/members',
    label: 'Состав клуба',
    icon: <Users />,
  },
]

const ADMIN_NAV_ITEMS: readonly SideNavItem[] = [
  {
    to: '/admin',
    label: 'Панель администратора',
    icon: <LayoutDashboard />,
    end: true,
  },
  {
    to: '/admin/clubs',
    label: 'Клубы',
    icon: <Building2 />,
  },
  {
    to: '/admin/applications',
    label: 'Заявки',
    icon: <Inbox />,
  },
  {
    to: '/admin/members',
    label: 'Участия',
    icon: <UserCheck />,
  },
  {
    to: '/admin/students',
    label: 'Обучающиеся',
    icon: <GraduationCap />,
  },
  {
    to: '/admin/employees',
    label: 'Сотрудники',
    icon: <Users />,
  },
  {
    to: '/admin/categories',
    label: 'Категории',
    icon: <FolderTree />,
  },
  {
    to: '/admin/tags',
    label: 'Теги',
    icon: <Tags />,
  },
  {
    to: '/admin/reports',
    label: 'Отчётность',
    icon: <FileSpreadsheet />,
  },
  {
    to: '/admin/audit',
    label: 'Журнал',
    icon: <History />,
  },
  {
    to: '/admin/data',
    label: 'Управление данными',
    icon: <ShieldAlert />,
  },
]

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

  const resolvedTitle = headerConfig.title ?? activeRoute?.title
  useDocumentTitle(resolvedTitle)

  const isAdminZone = pathname.startsWith('/admin')
  const navItems = isAdminZone ? ADMIN_NAV_ITEMS : LEADER_NAV_ITEMS
  const role = isAdminZone ? 'ADMIN' : 'LEADER'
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
