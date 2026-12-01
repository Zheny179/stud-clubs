import { getRouteById } from '@/app/routes'

export interface NavItem {
  label: string
  to: string
}

export const MAIN_NAV_ITEMS: NavItem[] = [
  { label: 'Каталог', to: getRouteById('П-02')?.path ?? '/clubs' },
  { label: 'О системе', to: '/about' },
]

export const MOBILE_NAV_ITEMS: NavItem[] = [
  { label: 'Главная', to: getRouteById('П-01')?.path ?? '/' },
  ...MAIN_NAV_ITEMS,
  { label: 'Войти', to: getRouteById('А-01')?.path ?? '/login' },
]
