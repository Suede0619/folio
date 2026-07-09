import { useEffect } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'

export default function App() {
  const { pathname } = useLocation()

  useEffect(() => {
    // reset focus target for screen readers on navigation
    document.getElementById('root')?.scrollTo?.(0, 0)
  }, [pathname])

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer />
      <ScrollRestoration />
    </>
  )
}
