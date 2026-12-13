import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  type RouteObject,
} from 'react-router'
import { ROUTES } from './routes'
import type { LayoutId } from './types'
import { AuthLayout } from '@/components/layouts/AuthLayout'
import { WorkspaceLayout } from '@/components/layouts/WorkspaceLayout'
import { EmptyStateLayout } from '@/components/layouts/EmptyStateLayout'
import { PublicLayout } from '@/components/layouts/PublicLayout'
import RequireAuth from '@/app/RequireAuth.tsx'

/**
 * Формирует массив объектов маршрутов React Router для заданного типа раскладки.
 * Маршрут catch-all (`*`) всегда размещается последним, чтобы иметь низший приоритет.
 * @param {LayoutId} layoutId - Идентификатор раскладки из реестра маршрутов.
 * @returns {RouteObject[]} Список дочерних маршрутов для выбранной раскладки.
 */
function getRoutesByLayout(layoutId: LayoutId): RouteObject[] {
  const layoutRoutes = ROUTES.filter((route) => route.layout === layoutId)

  const specificRoutes = layoutRoutes.filter((route) => route.path !== '*')
  const catchAllRoutes = layoutRoutes.filter((route) => route.path === '*')

  return [...specificRoutes, ...catchAllRoutes].map((route) => {
    const PageComponent = route.component

    const element =
      route.requiredRole === 'GUEST' ? (
        <PageComponent />
      ) : (
        <RequireAuth requiredRole={route.requiredRole}>
          <PageComponent />
        </RequireAuth>
      )

    return {
      path: route.path,
      element,
    }
  })
}

const router = createBrowserRouter(
  [
    {
      element: <PublicLayout />,
      children: [
        {
          path: '/me',
          element: (
            <Navigate
              to="/me/applications"
              replace
            />
          ),
        },
        ...getRoutesByLayout('public'),
      ],
    },
    {
      element: <AuthLayout />,
      children: getRoutesByLayout('auth'),
    },
    {
      element: <WorkspaceLayout />,
      children: getRoutesByLayout('workspace'),
    },
    {
      element: <EmptyStateLayout />,
      children: getRoutesByLayout('empty-state'),
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  }
)

/**
 * Корневой компонент приложения с провайдером маршрутизации
 */
function App() {
  return <RouterProvider router={router} />
}

export default App
