import { getRouteByPath } from '@/app/routes'
import { Breadcrumbs } from '@/components/ui/Breadcrumbs'
import { Button } from '@/components/ui/Button'
import { Icon } from '@/components/ui/Icon'
import { SkipLink } from '@/components/ui/SkipLink'
import { Footer } from '@/components/widgets/Footer'
import { TopBar } from '@/components/widgets/TopBar'
import { useDocumentTitle } from '@hooks/useDocumentTitle'
import { PageHeaderProvider, usePageHeaderConfig } from '@hooks/usePageHeader'
import { Building2 } from 'lucide-react'
import { Outlet, useLocation } from 'react-router'
import styles from './EmptyStateLayout.module.scss'
import { useCurrentUser, useLogout } from '@/api/auth'

const DEFAULT_EMPTY_STATE_TITLE = 'За вами не закреплён ни один клуб'

/**
 * Внутреннее содержимое раскладки пустого состояния рабочей зоны руководителя,
 * когда за пользователем не закреплён ни один клуб (НМ-02, НМ-03).
 * @returns {JSX.Element} Отрисованная раскладка пустого состояния.
 */
function EmptyStateLayoutContent() {
  const { pathname } = useLocation()
  const activeRoute = getRouteByPath(pathname)
  const headerConfig = usePageHeaderConfig()
  const { data } = useCurrentUser()
  const onLogout = useLogout()

  const resolvedTitle =
    headerConfig.title ?? activeRoute?.title ?? DEFAULT_EMPTY_STATE_TITLE
  useDocumentTitle(resolvedTitle)

  return (
    <div className={styles['empty-state-layout']}>
      <SkipLink />
      <TopBar
        role={data?.role}
        showSearch={false}
        onLogout={onLogout}
      />

      <main
        id="main-content"
        className={styles['empty-state-layout__content']}
        tabIndex={-1}
      >
        <section
          className={styles['empty-state-layout__card']}
          aria-labelledby="empty-workspace-title"
        >
          {headerConfig.breadcrumbs ??
            (headerConfig.showBreadcrumbs !== false && (
              <Breadcrumbs
                currentLabel={
                  headerConfig.breadcrumbCurrentLabel ??
                  DEFAULT_EMPTY_STATE_TITLE
                }
              />
            ))}

          <div className={styles['empty-state-layout__icon']}>
            <Icon>
              <Building2 />
            </Icon>
          </div>

          <h1
            id="empty-workspace-title"
            className={styles['empty-state-layout__title']}
          >
            {headerConfig.title ?? DEFAULT_EMPTY_STATE_TITLE}
          </h1>

          <p className={styles['empty-state-layout__description']}>
            {headerConfig.description ??
              'Управление сведениями объединения, заявками и составом доступно только действующему руководителю клуба. Обратитесь к администратору отдела воспитательной работы для назначения полномочий.'}
          </p>

          <div className={styles['empty-state-layout__actions']}>
            {headerConfig.actions ?? (
              <Button
                to="/clubs"
                label="Перейти в каталог клубов"
              />
            )}
          </div>

          <Outlet />
        </section>
      </main>

      <Footer />
    </div>
  )
}

/**
 * Раскладка пустого состояния рабочей зоны руководителя,
 * когда за пользователем не закреплён ни один клуб.
 * @returns {JSX.Element} Раскладка, обёрнутая в `PageHeaderProvider`.
 */
function EmptyStateLayout() {
  return (
    <PageHeaderProvider>
      <EmptyStateLayoutContent />
    </PageHeaderProvider>
  )
}

export default EmptyStateLayout
