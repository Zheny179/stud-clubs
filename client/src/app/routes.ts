import { HomePage } from '@/components/pages/HomePage'
import { StubPage } from '@/components/pages/StubPage'
import type { RouteConfig, RouteId } from './types'
import { createElement, type ComponentType } from 'react'
import { matchPath } from 'react-router'
import { NotFoundPage } from '@/components/pages/NotFoundPage'
import { ForbiddenPage } from '@/components/pages/ForbiddenPage'
import { LoginPage } from '@components/pages/LoginPage'

/**
 * Создаёт компонент-заглушку с заданным заголовком для маршрута.
 * @param {string} title - Заголовок страницы из Приложения Д ТЗ.
 * @returns {ComponentType} Компонент страницы-заглушки.
 */
function createStub(title: string): ComponentType {
  return function RouteStub() {
    return createElement(StubPage, { title })
  }
}

/**
 * Единый реестр всех 31 маршрутов Приложения Д ТЗ (требование НМ-06).
 * Содержит 28 маршрутов приоритета 1 и 2 маршрута приоритета 2 (АД-07, АД-11).
 */
export const ROUTES: readonly RouteConfig[] = [
  // Публичная зона
  {
    id: 'П-01',
    path: '/',
    title: 'Главная',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: HomePage,
  },
  {
    id: 'П-02',
    path: '/clubs',
    title: 'Каталог',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: createStub('Каталог'),
  },
  {
    id: 'П-03',
    path: '/clubs/:slug',
    title: 'Карточка клуба',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: createStub('Карточка клуба'),
  },
  {
    id: 'П-04',
    path: '/clubs/:slug/apply',
    title: 'Подача заявки',
    requiredRole: 'STUDENT',
    layout: 'public',
    priority: 1,
    component: createStub('Подача заявки'),
  },
  {
    id: 'П-05',
    path: '/about',
    title: 'О системе',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: createStub('О системе'),
  },
  // Аутентификация
  {
    id: 'А-01',
    path: '/login',
    title: 'Вход',
    requiredRole: 'GUEST',
    layout: 'auth',
    priority: 1,
    component: LoginPage,
  },

  // Личный кабинет обучающегося
  {
    id: 'ЛК-01',
    path: '/me/applications',
    title: 'Мои заявки',
    requiredRole: 'STUDENT',
    layout: 'public',
    priority: 1,
    component: createStub('Мои заявки'),
  },
  {
    id: 'ЛК-02',
    path: '/me/clubs',
    title: 'Мои объединения',
    requiredRole: 'STUDENT',
    layout: 'public',
    priority: 1,
    component: createStub('Мои объединения'),
  },
  {
    id: 'ЛК-03',
    path: '/me/profile',
    title: 'Профиль и пароль',
    requiredRole: 'STUDENT',
    layout: 'public',
    priority: 1,
    component: createStub('Профиль и пароль'),
  },

  // Рабочая зона руководителя клуба
  {
    id: 'РК-01',
    path: '/lead',
    title: 'Панель руководителя',
    requiredRole: 'LEADER',
    layout: 'workspace',
    priority: 1,
    component: createStub('Панель руководителя'),
  },
  {
    id: 'РК-02',
    path: '/lead/club',
    title: 'Сведения о клубе (форма)',
    requiredRole: 'LEADER',
    layout: 'workspace',
    priority: 1,
    component: createStub('Сведения о клубе (форма)'),
  },
  {
    id: 'РК-03',
    path: '/lead/applications',
    title: 'Заявки клуба',
    requiredRole: 'LEADER',
    layout: 'workspace',
    priority: 1,
    component: createStub('Заявки клуба'),
  },
  {
    id: 'РК-04',
    path: '/lead/applications/:id',
    title: 'Карточка заявки',
    requiredRole: 'LEADER',
    layout: 'workspace',
    priority: 1,
    component: createStub('Карточка заявки'),
  },
  {
    id: 'РК-05',
    path: '/lead/members',
    title: 'Состав клуба',
    requiredRole: 'LEADER',
    layout: 'workspace',
    priority: 1,
    component: createStub('Состав клуба'),
  },

  // Рабочая зона администратора
  {
    id: 'АД-01',
    path: '/admin',
    title: 'Панель администратора',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Панель администратора'),
  },
  {
    id: 'АД-02',
    path: '/admin/clubs',
    title: 'Реестр клубов',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Реестр клубов'),
  },
  {
    id: 'АД-03',
    path: '/admin/clubs/new',
    title: 'Создание клуба',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Создание клуба'),
  },
  {
    id: 'АД-04',
    path: '/admin/clubs/:id/edit',
    title: 'Редактирование клуба',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Редактирование клуба'),
  },
  {
    id: 'АД-05',
    path: '/admin/applications',
    title: 'Сводная очередь заявок',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Сводная очередь заявок'),
  },
  {
    id: 'АД-06',
    path: '/admin/applications/:id',
    title: 'Карточка заявки (компонент РК-04)',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Карточка заявки (компонент РК-04)'),
  },
  {
    id: 'АД-07',
    path: '/admin/members',
    title: 'Сводный реестр участий',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 2,
    component: createStub('Сводный реестр участий'),
  },
  {
    id: 'АД-08',
    path: '/admin/students',
    title: 'Реестр обучающихся',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Реестр обучающихся'),
  },
  {
    id: 'АД-09',
    path: '/admin/employees',
    title: 'Реестр сотрудников',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Реестр сотрудников'),
  },
  {
    id: 'АД-10',
    path: '/admin/categories',
    title: 'Справочник категорий',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Справочник категорий'),
  },
  {
    id: 'АД-11',
    path: '/admin/tags',
    title: 'Справочник тегов',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 2,
    component: createStub('Справочник тегов'),
  },
  {
    id: 'АД-12',
    path: '/admin/reports',
    title: 'Отчётность',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Отчётность'),
  },
  {
    id: 'АД-13',
    path: '/admin/audit',
    title: 'Журнал',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Журнал'),
  },
  {
    id: 'АД-14',
    path: '/admin/data',
    title: 'Управление данными',
    requiredRole: 'ADMIN',
    layout: 'workspace',
    priority: 1,
    component: createStub('Управление данными'),
  },

  // Служебные страницы
  {
    id: 'С-01',
    path: '/consent',
    title: 'Согласие на обработку ПДн',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: createStub('Согласие на обработку ПДн'),
  },
  {
    id: 'С-02',
    path: '*',
    title: 'Страница не найдена (404)',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: NotFoundPage,
  },
  {
    id: 'С-03',
    path: '/forbidden',
    title: 'Доступ запрещен (403)',
    requiredRole: 'GUEST',
    layout: 'public',
    priority: 1,
    component: ForbiddenPage,
  },
]

/**
 * Возвращает конфигурацию маршрута по его идентификатору из Приложения Д ТЗ.
 * @param {RouteId} id - Уникальный шифр маршрута (например, 'П-01').
 * @returns {RouteConfig | undefined} Конфигурация найденного маршрута.
 */
export function getRouteById(id: RouteId): RouteConfig | undefined {
  return ROUTES.find((route) => route.id === id)
}

/**
 * Находит конфигурацию маршрута по фактическому URL-пути с учётом динамических параметров.
 * @param {string} pathname - Текущий или проверяемый путь (например, '/clubs/robotics').
 * @returns {RouteConfig | undefined} Конфигурация подходящего маршрута.
 */
export function getRouteByPath(pathname: string): RouteConfig | undefined {
  const matched = ROUTES.find(
    (route) =>
      route.path !== '*' &&
      matchPath({ path: route.path, end: true }, pathname) !== null
  )

  return matched ?? ROUTES.find((route) => route.path === '*')
}
