import styles from './PublicLayout.module.scss'
import { TopBar } from '@/components/widgets/TopBar'
import { Outlet } from 'react-router'
import { Footer } from '@/components/widgets/Footer'
import { SkipLink } from '@/components/ui/SkipLink'

/**
 * Раскладка для публичной зоны и страниц личного кабинета обучающегося
 */
function PublicLayout() {
  return (
    <div className={styles['public-layout']}>
      <SkipLink />
      <TopBar />

      <main
        id="main-content"
        className={styles['public-layout__content']}
        tabIndex={-1}
      >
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

export default PublicLayout
