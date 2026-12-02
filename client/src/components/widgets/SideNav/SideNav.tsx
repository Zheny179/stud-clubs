import styles from './SideNav.module.scss'
import { type ReactElement, type SVGProps } from 'react'
import clsx from 'clsx'
import { Icon } from '@/components/ui/Icon'
import { Button } from '@/components/ui/Button'
import { X } from 'lucide-react'
import { NavLink } from 'react-router'

export interface SideNavItem {
  /** Путь маршрута из Приложения Д ТЗ. */
  to: string
  /** Отображаемое название пункта меню. */
  label: string
  /** Иконка пункта навигации. */
  icon: ReactElement<SVGProps<SVGSVGElement>>
  /** Требуется ли точное совпадение пути (для корневых /lead и /admin). */
  end?: boolean | undefined
}

export interface SideNavProps {
  /** Пункты меню текущей рабочей зоны. */
  items: readonly SideNavItem[]
  /** Подпись навигации для скринридеров (aria-label). */
  ariaLabel: string
  /** Открыт ли drawer на экранах < 1024px. */
  isOpen?: boolean | undefined
  /** Обработчик закрытия drawer. */
  onClose?: () => void | undefined
}

/**
 * Боковая навигация для рабочих зон руководителя и администратора (Э-05, ДИ-10).
 * @param {SideNavProps} props - Свойства компонента.
 */
function SideNav(props: SideNavProps) {
  const { items, ariaLabel, isOpen = false, onClose } = props

  return (
    <>
      {isOpen && (
        <div
          className={styles['side-nav-backdrop']}
          aria-hidden="true"
          onClick={onClose}
        />
      )}

      <aside
        id="workspace-sidenav"
        className={clsx(styles['side-nav'], isOpen && styles['is-open'])}
        aria-label={ariaLabel}
      >
        <div className={styles['side-nav__mobile-header']}>
          <span className={styles['side-nav__mobile-title']}>Разделы</span>
          <Button
            mode="burger-menu"
            type="button"
            icon={<X />}
            label="Закрыть меню"
            isLabelHidden
            {...(onClose ? { onClick: onClose } : {})}
          />
        </div>

        <nav className={styles['side-nav__nav']}>
          <ul className={styles['side-nav__list']}>
            {items.map((item) => (
              <li
                key={item.to}
                className={styles['side-nav__item']}
              >
                <NavLink
                  to={item.to}
                  end={item.end ?? false}
                  className={({ isActive }) =>
                    clsx(
                      styles['side-nav__link'],
                      isActive && styles['is-active']
                    )
                  }
                  {...(onClose ? { onClick: onClose } : {})}
                >
                  <Icon>{item.icon}</Icon>
                  <span>{item.label}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  )
}

export default SideNav
