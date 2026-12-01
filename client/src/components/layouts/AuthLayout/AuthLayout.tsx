import { SkipLink } from '@/components/ui/SkipLink'
import styles from './AuthLayout.module.scss'
import { Logo } from '@/components/ui/Logo'
import { Outlet } from 'react-router'

/**
 * Центрированная раскладка для страницы аутентификации (А-01)
 */
function AuthLayout() {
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

        <div className={styles['auth-layout__card']}>
          <Outlet />
        </div>
      </main>
    </div>
  )
}

export default AuthLayout
