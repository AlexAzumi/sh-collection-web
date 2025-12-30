import { AnimatePresence } from 'motion/react'
import React, { type FC, Suspense } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router'

import { AnimatedRoute } from '@/components/AnimatedRoute'
import { Breadcrumbs } from '@/components/Breadcrumbs'
import { Header } from '@/components/Header'

const HomeView = React.lazy(() => import('@/views/HomeView'))

const router = createBrowserRouter([
  {
    path: '/',
    element: <AnimatedRoute />,
    children: [
      {
        index: true,
        element: <HomeView />,
      },
    ],
  },
])

const App: FC = () => {
  return (
    <>
      <Header />
      <Breadcrumbs />
      <div className='flex min-h-0 flex-1 bg-neutral-100'>
        <Suspense>
          <AnimatePresence mode='wait'>
            <RouterProvider router={router} />
          </AnimatePresence>
        </Suspense>
      </div>
    </>
  )
}

export default App
