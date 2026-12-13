import type { SideNavItem } from '@components/widgets/SideNav'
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

export const LEADER_NAV_ITEMS: readonly SideNavItem[] = [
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

export const ADMIN_NAV_ITEMS: readonly SideNavItem[] = [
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
