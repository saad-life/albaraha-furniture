import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { Phone, Mail, MapPin, Instagram } from 'lucide-react'

const Footer = () => {
  const { t } = useLanguage()

  return (
    <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 lg:grid-cols-4">
          {/* Logo and About */}
          <div className="space-y-4">
            <Link to="/" className="text-2xl font-bold">
              <span className="gold-gradient">Albaraha</span> Furniture
            </Link>
            <p className="text-gray-300">
              Over 30 years of excellence in providing luxury furniture and interior solutions in Dubai.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{t('nav.home')}</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-gold transition-colors">
                  {t('nav.home')}
                </Link>
              </li>
              <li>
                <Link to="/gallery" className="text-gray-300 hover:text-gold transition-colors">
                  {t('nav.gallery')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-gray-300 hover:text-gold transition-colors">
                  {t('nav.contact')}
                </Link>
              </li>
              <li>
                <Link to="/auth" className="text-gray-300 hover:text-gold transition-colors">
                  {t('nav.login')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{t('home.services.title')}</h3>
            <ul className="space-y-2">
              <li className="text-gray-300">Luxury Furniture</li>
              <li className="text-gray-300">Upholstery</li>
              <li className="text-gray-300">Carpets</li>
              <li className="text-gray-300">Decorative Curtains</li>
              <li className="text-gray-300">Office Curtains</li>
              <li className="text-gray-300">PVC Flooring</li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">{t('contact.title')}</h3>
            <ul className="space-y-3">
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-gold" />
                <a href="tel:+971507259335" className="text-gray-300 hover:text-gold transition-colors">
                  +971 50 725 9335
                </a>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-2 text-gold" />
                <a href="tel:+97142733553" className="text-gray-300 hover:text-gold transition-colors">
                  +971 42 733 553
                </a>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-2 text-gold" />
                <a href="mailto:albaraha101@gmail.com" className="text-gray-300 hover:text-gold transition-colors">
                  albaraha101@gmail.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin size={18} className="mr-2 mt-1 text-gold" />
                <span className="text-gray-300">
                  Dubai, Deira, Naif Rd, Al Baraha Furnitures LLC
                </span>
              </li>
              <li className="flex items-center">
                <Instagram size={18} className="mr-2 text-gold" />
                <a
                  href="https://www.instagram.com/albaraha.furniture.co"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-gold transition-colors"
                >
                  @albaraha.furniture.co
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-gray-800 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} Albaraha Furniture LLC. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer