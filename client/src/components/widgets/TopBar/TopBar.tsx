import styles from './TopBar.module.scss'
import clsx from 'clsx'
import { type UserRole } from '@studclubs/shared'
import { Button } from '@/components/ui/Button'
import { LogOut, Menu, Search, X } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'
import { Navigation } from '@/components/ui/Navigation'
import { Icon } from '@/components/ui/Icon'
import { MOBILE_NAV_ITEMS } from '@/constants/navigation'
import {
  useEffect,
  useRef,
  useState,
  type SyntheticEvent,
  type TransitionEvent,
} from 'react'
import { useLocation } from 'react-router'

const ROLE_LABELS: Record<Exclude<UserRole, 'GUEST'>, string> = {
  STUDENT: 'Обучающийся',
  LEADER: 'Руководитель',
  ADMIN: 'Администратор',
}

export interface TopBarProps {
  /** Текущая роль пользователя (по умолчанию 'GUEST') */
  role?: UserRole | undefined
  /** Показывать ли строку быстрого поиска по клубам */
  showSearch?: boolean | undefined
  /** Режим рабочей зоны (использует SideNav вместо мобильного overlay-меню) */
  isWorkspace?: boolean | undefined
  /** Состояние открытия боковой панели SideNav на мобильных устройствах */
  isSideNavOpen?: boolean | undefined
  /** Обработчик переключения боковой панели SideNav */
  onToggleSideNav?: () => void | undefined
  /** Обработчик выхода из учётной записи */
  onLogout?: () => void | undefined
}

/**
 * Верхняя панель навигации с логотипом, индикатором роли, действиями и адаптивным меню.
 * @param {TopBarProps} props - Свойства компонента.
 */
function TopBar(props: TopBarProps) {
  const {
    role = 'GUEST',
    showSearch = true,
    isWorkspace = false,
    isSideNavOpen = false,
    onToggleSideNav,
    onLogout,
  } = props

  const dialogRef = useRef<HTMLDialogElement>(null)
  const [isOpen, setIsOpen] = useState(false)
  const { pathname } = useLocation()
  const openRafRef = useRef<number | null>(null)
  const [prevPathname, setPrevPathname] = useState(pathname)

  if (pathname !== prevPathname) {
    setPrevPathname(pathname)
    if (isOpen) {
      setIsOpen(false)
    }
  }

  useEffect(() => {
    if (!isOpen) {
      if (openRafRef.current !== null) {
        cancelAnimationFrame(openRafRef.current)
        openRafRef.current = null
      }
      document.documentElement.classList.remove('is-lock')
    }
  }, [isOpen])

  const openMenu = () => {
    const dialogElement = dialogRef.current
    if (!dialogElement || dialogElement.open) {
      return
    }

    dialogElement.showModal()
    document.documentElement.classList.add('is-lock')
    dialogElement.focus()

    openRafRef.current = requestAnimationFrame(() => {
      setIsOpen(true)
    })
  }

  const closeMenu = () => {
    if (openRafRef.current !== null) {
      cancelAnimationFrame(openRafRef.current)
      openRafRef.current = null
    }

    setIsOpen(false)
    document.documentElement.classList.remove('is-lock')
  }

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 768px)')

    const handleViewportChange = (e: MediaQueryListEvent) => {
      if (e.matches && isOpen) {
        closeMenu()
        dialogRef.current?.close()
      }
    }

    mediaQuery.addEventListener('change', handleViewportChange)
    return () => mediaQuery.removeEventListener('change', handleViewportChange)
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      return
    }

    const el = dialogRef.current

    if (!el?.open) {
      return
    }

    const id = window.setTimeout(() => el.close(), 600) // чуть больше, чем duration
    return () => {
      window.clearTimeout(id)
    }
  }, [isOpen])

  const handleTransitionEnd = (e: TransitionEvent<HTMLDialogElement>) => {
    if (
      e.target === dialogRef.current &&
      e.propertyName === 'translate' &&
      !isOpen
    ) {
      dialogRef.current?.close()
    }
  }

  const handleCancel = (e: SyntheticEvent<HTMLDialogElement>) => {
    e.preventDefault()
    closeMenu()
  }

  useEffect(() => {
    return () => {
      if (openRafRef.current !== null) {
        cancelAnimationFrame(openRafRef.current)
      }

      document.documentElement.classList.remove('is-lock')
    }
  }, [])

  const isAuthenticated = role !== 'GUEST'

  return (
    <header className={styles['top-bar']}>
      <div className={styles['top-bar__left']}>
        {isWorkspace && (
          <Button
            mode="burger-menu"
            className={styles['top-bar__workspace-burger']}
            icon={<Menu />}
            label="Открыть навигацию раздела"
            aria-controls="workspace-sidenav"
            aria-expanded={isSideNavOpen}
            isLabelHidden
            {...(onToggleSideNav ? { onClick: onToggleSideNav } : {})}
          />
        )}
        <Logo />
        {!isWorkspace && <Navigation className="hidden-mobile" />}
      </div>

      {showSearch && (
        <form
          role="search"
          className={styles['top-bar__search']}
        >
          <Icon>
            <Search />
          </Icon>
          <input
            className={styles['top-bar__search-input']}
            type="search"
            name="search"
            aria-label="Поиск по клубам"
            placeholder="Поиск по клубам…"
          />
        </form>
      )}

      <div className={styles['top-bar__actions']}>
        {isAuthenticated ? (
          <>
            <span className={styles['top-bar__role-badge']}>
              {ROLE_LABELS[role]}
            </span>
            <Button
              className={clsx(styles['top-bar__actions-logout'])}
              mode="icon"
              icon={<LogOut />}
              label="Выйти"
              {...(onLogout ? { onClick: onLogout } : {})}
            />
          </>
        ) : (
          <Button
            to="/login"
            className={clsx(styles['top-bar__actions-login'], 'hidden-mobile')}
            label="Войти"
          />
        )}

        {!isWorkspace && (
          <Button
            mode="burger-menu"
            className="visible-mobile"
            icon={<Menu />}
            label="Открыть меню"
            aria-controls="overlay-menu"
            aria-haspopup="dialog"
            isLabelHidden
            onClick={openMenu}
          />
        )}
      </div>

      {!isWorkspace && (
        <dialog
          id="overlay-menu"
          className={clsx(styles['overlay-menu'], isOpen && styles['is-open'])}
          ref={dialogRef}
          onCancel={handleCancel}
          onTransitionEnd={handleTransitionEnd}
          aria-label="Основное меню"
        >
          <div className={styles['overlay-menu__inner']}>
            <div className={styles['overlay-menu__top']}>
              <Logo
                isText
                onClick={closeMenu}
              />
              <Button
                mode="burger-menu"
                type="button"
                icon={<X />}
                label="Закрыть меню"
                isLabelHidden
                onClick={closeMenu}
              />
            </div>
            <Navigation
              items={MOBILE_NAV_ITEMS}
              className={styles['overlay-menu__nav']}
              ariaLabel="Мобильная навигация"
              onLinkClick={closeMenu}
            />
          </div>
        </dialog>
      )}
    </header>
  )
}

export default TopBar
