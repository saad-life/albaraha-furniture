import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ChevronRight, Home } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

interface BreadcrumbProps {
  items?: {
    label: string
    path?: string
  }[]
  className?: string
}

const Breadcrumb: React.FC<BreadcrumbProps> = ({ items = [], className = '' }) => {
  const location = useLocation()
  const { t, direction } = useLanguage()
  
  // If no items are provided, generate them from the current path
  const breadcrumbItems = items.length > 0 ? items : generateBreadcrumbItems(location.pathname, t)

  // If there are no items (even after generation), don't render anything
  if (breadcrumbItems.length === 0) return null

  return (
    <nav className={`flex ${className}`} aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center space-x-2 ${direction === 'rtl' ? 'space-x-reverse' : ''}`}>
        <li>
          <Link
            to="/"
            className="flex items-center text-gray-500 hover:text-gold transition-colors"
          >
            <Home className="h-4 w-4" />
          </Link>
        </li>

        {breadcrumbItems.map((item, index) => {
          const isLast = index === breadcrumbItems.length - 1

          return (
            <li key={index} className="flex items-center">
              <ChevronRight className={`h-4 w-4 text-gray-400 ${direction === 'rtl' ? 'rotate-180' : ''}`} />
              {isLast || !item.path ? (
                <span className="ml-2 text-gray-700 font-medium">{item.label}</span>
              ) : (
                <Link
                  to={item.path}
                  className="ml-2 text-gray-500 hover:text-gold transition-colors"
                >
                  {item.label}
                </Link>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

// Helper function to generate breadcrumb items from a path
const generateBreadcrumbItems = (path: string, t: (key: string) => string) => {
  if (path === '/') return []

  const segments = path.split('/').filter(Boolean)
  
  return segments.map((segment, index) => {
    // Create the path for this breadcrumb item
    const itemPath = `/${segments.slice(0, index + 1).join('/')}`
    
    // Get the label based on the segment
    let label = ''
    switch (segment) {
      case 'gallery':
        label = t('nav.gallery')
        break
      case 'contact':
        label = t('nav.contact')
        break
      case 'auth':
        label = t('nav.login')
        break
      case 'userdash':
        label = t('nav.dashboard')
        break
      default:
        // Capitalize the first letter of the segment
        label = segment.charAt(0).toUpperCase() + segment.slice(1)
    }
    
    return {
      label,
      path: index === segments.length - 1 ? undefined : itemPath
    }
  })
}

export default Breadcrumb