import { SkipLink } from '@/components/ui/SkipLink'
import styles from './EmptyStateLayout.module.scss'
import { TopBar } from '@/components/widgets/TopBar'
import { Icon } from '@/components/ui/Icon'
import { Building2 } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Outlet } from 'react-router'
import { Footer } from '@/components/widgets/Footer'

/**
 * Раскладка пустого состояния рабочей зоны руководителя,
 * когда за пользователем не закреплён ни один клуб
 */
function EmptyStateLayout() {
  return (
    <div className={styles['empty-state-layout']}>
      <SkipLink />
      <TopBar
        role="LEADER"
        showSearch={false}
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
          <div className={styles['empty-state-layout__icon']}>
            <Icon>
              <Building2 />
            </Icon>
          </div>

          <h1
            id="empty-workspace-title"
            className={styles['empty-state-layout__title']}
          >
            За вами не закреплён ни один клуб
          </h1>

          <p className={styles['empty-state-layout__description']}>
            Управление сведениями объединения, заявками и составом доступно
            только действующему руководителю клуба. Обратитесь к администратору
            отдела воспитательной работы для назначения полномочий.
          </p>

          <div className={styles['empty-state-layout__actions']}>
            <Button
              to="/clubs"
              label="Перейти в каталог клубов"
            />
          </div>

          <Outlet />
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default EmptyStateLayout
