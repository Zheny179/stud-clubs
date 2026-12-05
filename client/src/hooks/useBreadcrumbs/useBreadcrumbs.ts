import { getRouteByPath, ROUTES } from '@/app/routes'
import type { BreadcrumbItem } from '@components/ui/Breadcrumbs'
import { useMemo } from 'react'
import { matchPath, useLocation } from 'react-router'

export interface UseBreadcrumbsOptions {
  /**
   * Пользовательский заголовок для последнего (текущего) элемента цепочки.
   * Полезно для динамических страниц (например, название конкретного клуба).
   */
  currentLabel?: string | undefined
  /**
   * Добавлять ли корневой пункт «Главная» (`/`), если текущий маршрут не начинается с него.
   * @default true
   */
  includeHome?: boolean | undefined
}

/**
 * Находит метаданные маршрута в `ROUTES` по конкретному URL-пути,
 * исключая catch-all маршрут `*` и служебную страницу `/forbidden`.
 * @param {string} pathname - Нормализованный путь URL (например, `'/clubs'` или `'/clubs/cyber-sport'`).
 * @returns {RouteMeta | undefined} Метаданные найденного маршрута
 */

function findMatchingRoute(pathname: string) {
  const exactOrParamRoute = ROUTES.find(
    (route) =>
      route.path !== '*' &&
      route.path !== '/forbidden' &&
      matchPath({ path: route.path, end: true }, pathname) !== null
  )

  return exactOrParamRoute
}

/**
 * Вычисляет навигационную цепочку «хлебных крошек» (НМ-03)
 * на основе текущего URL (`useLocation`) и реестра маршрутов `ROUTES`.
 * @param {UseBreadcrumbsOptions} [options] - Дополнительные параметры построения цепочки.
 * @returns {BreadcrumbItem[]} Массив шагов навигации для компонента `Breadcrumbs`.
 * @example
 * const breadcrumbs = useBreadcrumbs()
 * const clubBreadcrumbs = useBreadcrumbs({ currentLabel: 'Киберспортивный клуб' })
 */
export function useBreadcrumbs(
  options?: UseBreadcrumbsOptions | undefined
): BreadcrumbItem[] {
  const { currentLabel, includeHome = true } = options ?? {}
  const { pathname } = useLocation()

  return useMemo(() => {
    const normalizedPath =
      pathname.length > 1 && pathname.endsWith('/')
        ? pathname.slice(0, -1)
        : pathname

    const activeRoute = getRouteByPath(normalizedPath)
    if (!activeRoute || activeRoute.path === '*' || activeRoute.id === 'С-03') {
      return []
    }

    const segments = normalizedPath.split('/').filter(Boolean)
    const candidatePaths: string[] = []

    if (includeHome) {
      candidatePaths.push('/')
    }

    let accumulatedPath = ''
    for (const segment of segments) {
      accumulatedPath += `/${segment}`
      if (!candidatePaths.includes(accumulatedPath)) {
        candidatePaths.push(accumulatedPath)
      }
    }

    const items: BreadcrumbItem[] = []
    const seenRouteIds = new Set<string>()

    for (const candidatePath of candidatePaths) {
      const matchedRoute = findMatchingRoute(candidatePath)
      if (!matchedRoute || seenRouteIds.has(matchedRoute.id)) {
        continue
      }

      seenRouteIds.add(matchedRoute.id)
      items.push({
        label: matchedRoute.title,
        to: candidatePath,
      })
    }

    const lastItem = items.at(-1)
    if (lastItem) {
      const resolvedLastLabel =
        currentLabel && currentLabel.trim() !== ''
          ? currentLabel.trim()
          : lastItem.label

      items[items.length - 1] = {
        label: resolvedLastLabel,
      }
    }

    return items
  }, [pathname, currentLabel, includeHome])
}
