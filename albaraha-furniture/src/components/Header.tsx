import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Menu, X, Globe } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'

interface HeaderProps {
  scrolled: boolean
  isGalleryPage: boolean
}

const Header = ({ scrolled, isGalleryPage }: HeaderProps) => {
  const { t, toggleLanguage, language } = useLanguage()
  const { user, signOut } = useAuth()
  const navigate = useNavigate()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Set mounted state after initial render to prevent hydration issues
  useEffect(() => {
    setIsMounted(true)
  }, [])

  const handleSignOut = async () => {
    await signOut()
    navigate('/')
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  // Determine header background class
  const headerBgClass = scrolled || isGalleryPage
    ? 'bg-black'
    : 'bg-transparent'

  // Prevent rendering until client-side to avoid hydration mismatch
  if (!isMounted) return null

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${headerBgClass}`}
    >
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-white">
          <span className="gold-gradient">Albaraha</span> Furniture
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden space-x-8 md:flex">
          <Link to="/" className="text-white hover:text-gold transition-colors">
            {t('nav.home')}
          </Link>
          <Link to="/gallery" className="text-white hover:text-gold transition-colors">
            {t('nav.gallery')}
          </Link>
          <Link to="/contact" className="text-white hover:text-gold transition-colors">
            {t('nav.contact')}
          </Link>
          {user ? (
            <Link to="/userdash" className="text-white hover:text-gold transition-colors">
              {t('nav.dashboard')}
            </Link>
          ) : null}
        </nav>

        {/* Right side actions */}
        <div className="hidden items-center space-x-4 md:flex">
          {/* Language toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center rounded-full bg-white/10 p-2 text-white hover:bg-white/20"
            aria-label="Toggle language"
          >
            <Globe size={20} />
            <span className="ml-2">{language === 'en' ? 'العربية' : 'English'}</span>
          </button>

          {/* Auth button */}
          {user ? (
            <button
              onClick={handleSignOut}
              className="rounded-md bg-gold px-4 py-2 text-black hover:bg-gold/80 transition-colors"
            >
              {t('nav.logout')}
            </button>
          ) : (
            <Link
              to="/auth"
              className="rounded-md bg-gold px-4 py-2 text-black hover:bg-gold/80 transition-colors"
            >
              {t('nav.login')}
            </Link>
          )}
        </div>

        {/* Mobile menu button */}
        <button
          className="text-white md:hidden"
          onClick={toggleMobileMenu}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileMenuOpen && (
        <div className="absolute left-0 top-20 z-50 w-full bg-black p-4 md:hidden">
          <nav className="flex flex-col space-y-4">
            <Link
              to="/"
              className="text-white hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.home')}
            </Link>
            <Link
              to="/gallery"
              className="text-white hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.gallery')}
            </Link>
            <Link
              to="/contact"
              className="text-white hover:text-gold"
              onClick={() => setMobileMenuOpen(false)}
            >
              {t('nav.contact')}
            </Link>
            {user ? (
              <Link
                to="/userdash"
                className="text-white hover:text-gold"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.dashboard')}
              </Link>
            ) : null}

            {/* Language toggle */}
            <button
              onClick={() => {
                toggleLanguage()
                setMobileMenuOpen(false)
              }}
              className="flex items-center text-white"
            >
              <Globe size={20} />
              <span className="ml-2">{language === 'en' ? 'العربية' : 'English'}</span>
            </button>

            {/* Auth button */}
            {user ? (
              <button
                onClick={() => {
                  handleSignOut()
                  setMobileMenuOpen(false)
                }}
                className="rounded-md bg-gold px-4 py-2 text-black"
              >
                {t('nav.logout')}
              </button>
            ) : (
              <Link
                to="/auth"
                className="rounded-md bg-gold px-4 py-2 text-black"
                onClick={() => setMobileMenuOpen(false)}
              >
                {t('nav.login')}
              </Link>
            )}
          </nav>
        </div>
      )}
    </header>
  )
}

export default Header