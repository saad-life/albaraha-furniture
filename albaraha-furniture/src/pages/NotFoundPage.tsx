import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'

const NotFoundPage = () => {
  const { t } = useLanguage()

  return (
    <div className="container mx-auto py-20 px-4 text-center">
      <div className="max-w-lg mx-auto">
        <h1 className="text-9xl font-bold text-primary-600">404</h1>
        <h2 className="text-3xl font-playfair font-bold mt-4 mb-6">{t('notFound.title')}</h2>
        <p className="text-gray-600 mb-8">{t('notFound.message')}</p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link 
            to="/"
            className="px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white rounded-md transition-colors"
          >
            {t('notFound.backHome')}
          </Link>
          <Link 
            to="/contact"
            className="px-6 py-3 border border-gray-300 hover:border-gray-400 rounded-md transition-colors"
          >
            {t('notFound.contactUs')}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default NotFoundPage