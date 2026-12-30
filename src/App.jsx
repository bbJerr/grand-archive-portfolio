import { createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import Layout from './components/layout/Layout'
import OpeningScreen from './components/layout/OpeningScreen'
import Mishap from './pages/Mishap'
import NotFound from './pages/NotFound'

// Each page is its own download, so visitors only wait for the one they open.
const pages = {
  '/': () => import('./pages/Home'),
  '/projects': () => import('./pages/Projects'),
  '/projects/:slug': () => import('./pages/ProjectDetail'),
  '/about': () => import('./pages/About'),
  '/academy': () => import('./pages/Academy'),
  '/records': () => import('./pages/Records'),
  '/contact': () => import('./pages/Contact'),
}

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <Mishap />,
    hydrateFallbackElement: <OpeningScreen />,
    children: [
      ...Object.entries(pages).map(([path, load]) => ({
        path,
        lazy: { Component: async () => (await load()).default },
      })),
      { path: '*', element: <NotFound /> },
    ],
  },
])

// Once the first page has settled, fetch the others so navigation feels instant.
window.addEventListener('load', () => {
  setTimeout(() => Object.values(pages).forEach((load) => load().catch(() => {})), 2000)
})

export default function App() {
  return <RouterProvider router={router} />
}
