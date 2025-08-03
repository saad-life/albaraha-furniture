import { Outlet, useLocation } from 'react-router-dom'
import { useEffect, useState } from 'react'
import Header from './Header'
import Footer from './Footer'

const Layout = () => {
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const isGalleryPage = location.pathname.includes('/gallery')

  // Handle scroll event to change header background
  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY
      if (offset > 50) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  return (
    <div className="flex min-h-screen flex-col">
      <Header scrolled={scrolled} isGalleryPage={isGalleryPage} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}

export default Layout