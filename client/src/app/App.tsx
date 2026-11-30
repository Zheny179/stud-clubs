import { MainLayout } from '@/components/layouts/MainLayout'
import {
  createBrowserRouter,
  Navigate,
  RouterProvider,
  type RouteObject,
} from 'react-router'
import { ROUTES } from './routes'

const routeObjects: RouteObject[] = ROUTES.map((route) => {
  const PageComponnent = route.component

  return {
    path: route.path,
    element: <PageComponnent />,
  }
})

const router = createBrowserRouter(
  [
    {
      element: <MainLayout />,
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
        ...routeObjects,
      ],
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
