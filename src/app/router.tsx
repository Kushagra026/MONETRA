import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './layouts/root-layout'
import { HomePage } from '../pages/home-page'
import { PlaceholderPage } from '../pages/placeholder-page'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/companies', element: <PlaceholderPage section="Company Explorer" /> },
      { path: '/analysis', element: <PlaceholderPage section="Financial Analysis" /> },
      { path: '/valuation', element: <PlaceholderPage section="Valuation Studio" /> },
      { path: '/comparables', element: <PlaceholderPage section="Comparables" /> },
      { path: '/reports', element: <PlaceholderPage section="Reports" /> },
      { path: '/settings', element: <PlaceholderPage section="Settings" /> },
    ],
  },
])
