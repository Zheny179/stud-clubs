import { getRouteById } from '@/app/routes'

export interface FooterNavItem {
  title: string
  link: string
}

export interface FooterNavSection {
  title: string
  list: FooterNavItem[]
}

export const NAV_LISTS: FooterNavSection[] = [
  {
    title: 'РАЗДЕЛЫ',
    list: [
      {
        title: 'Главная',
        link: getRouteById('П-01')?.path ?? '/',
      },

      {
        title: 'Каталог объединений',
        link: getRouteById('П-02')?.path ?? '/clubs',
      },
      {
        title: 'О системе',
        link: getRouteById('П-05')?.path ?? '/about',
      },
      {
        title: 'Вход',
        link: getRouteById('А-01')?.path ?? '/login',
      },
    ],
  },
  {
    title: 'ДОКУМЕНТЫ',
    list: [
      {
        title: 'Согласие на обработку ПДн',
        link: getRouteById('С-01')?.path ?? '/consent',
      },
    ],
  },
  {
    title: 'КОНТАКТЫ',
    list: [
      {
        title: 'ovk@kuzpk.ru',
        link: 'mailto:ovk@kuzpk.ru',
      },
      {
        title: '+7 3842 55-01-01',
        link: 'tel:+73842550101',
      },
    ],
  },
]
