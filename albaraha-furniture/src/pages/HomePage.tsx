import { Link } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { useAuth } from '../contexts/AuthContext'
import { ChevronDown } from 'lucide-react'

const HomePage = () => {
  const { t } = useLanguage()
  const { user } = useAuth()

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative flex min-h-screen items-center justify-center bg-black bg-[url('/images/hero-bg.jpg')] bg-cover bg-center bg-no-repeat">
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="container relative z-10 mx-auto px-4 text-center text-white">
          <h1 className="mb-6 text-4xl font-bold md:text-6xl">
            <span className="gold-gradient">{t('home.hero.title')}</span>
          </h1>
          <p className="mb-8 text-xl md:text-2xl">{t('home.hero.subtitle')}</p>
          <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
            <Link
              to={user ? '/userdash' : '/auth'}
              className="rounded-md bg-gold px-6 py-3 text-black transition-transform hover:scale-105"
            >
              {t('home.hero.register')}
            </Link>
            <Link
              to="/gallery"
              className="rounded-md border border-gold bg-transparent px-6 py-3 text-white transition-transform hover:scale-105"
            >
              {t('home.hero.viewCollection')}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-scroll-down">
          <a href="#about" aria-label="Scroll down">
            <ChevronDown size={32} className="text-white" />
          </a>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t('home.about.title')}</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              {t('home.about.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Years of Experience */}
            <div className="rounded-lg bg-white p-8 shadow-lg transition-transform hover:scale-105">
              <div className="text-4xl font-bold text-gold">30+</div>
              <div className="mt-2 text-xl font-semibold">{t('home.about.years')}</div>
            </div>

            {/* Happy Clients */}
            <div className="rounded-lg bg-white p-8 shadow-lg transition-transform hover:scale-105">
              <div className="text-4xl font-bold text-gold">5000+</div>
              <div className="mt-2 text-xl font-semibold">{t('home.about.clients')}</div>
            </div>

            {/* Completed Projects */}
            <div className="rounded-lg bg-white p-8 shadow-lg transition-transform hover:scale-105">
              <div className="text-4xl font-bold text-gold">3000+</div>
              <div className="mt-2 text-xl font-semibold">{t('home.about.projects')}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="bg-gray-100 py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t('home.services.title')}</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              {t('home.services.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t('home.services.items').map((service: any, index: number) => (
              <div
                key={index}
                className="rounded-lg bg-white p-6 shadow-lg transition-all hover:shadow-xl"
              >
                <h3 className="mb-3 text-xl font-semibold">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold md:text-4xl">{t('home.products.title')}</h2>
            <p className="mx-auto max-w-3xl text-lg text-gray-600">
              {t('home.products.description')}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {/* Sofas */}
            <div className="group relative overflow-hidden rounded-lg">
              <div className="aspect-w-16 aspect-h-9 h-64 w-full">
                <img
                  src="/images/sofa.jpg"
                  alt="Luxury Sofas"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {t('home.products.categories.sofas.title')}
                </h3>
                <p className="mb-4 text-center text-white">
                  {t('home.products.categories.sofas.description')}
                </p>
                <Link
                  to="/gallery?category=sofas"
                  className="rounded-md bg-gold px-4 py-2 text-black transition-colors hover:bg-gold/80"
                >
                  {t('home.products.viewAll')}
                </Link>
              </div>
            </div>

            {/* Carpets */}
            <div className="group relative overflow-hidden rounded-lg">
              <div className="aspect-w-16 aspect-h-9 h-64 w-full">
                <img
                  src="/images/carpet.jpg"
                  alt="Luxury Carpets"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {t('home.products.categories.carpets.title')}
                </h3>
                <p className="mb-4 text-center text-white">
                  {t('home.products.categories.carpets.description')}
                </p>
                <Link
                  to="/gallery?category=carpets"
                  className="rounded-md bg-gold px-4 py-2 text-black transition-colors hover:bg-gold/80"
                >
                  {t('home.products.viewAll')}
                </Link>
              </div>
            </div>

            {/* Curtains */}
            <div className="group relative overflow-hidden rounded-lg">
              <div className="aspect-w-16 aspect-h-9 h-64 w-full">
                <img
                  src="/images/curtain.jpg"
                  alt="Luxury Curtains"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {t('home.products.categories.curtains.title')}
                </h3>
                <p className="mb-4 text-center text-white">
                  {t('home.products.categories.curtains.description')}
                </p>
                <Link
                  to="/gallery?category=curtains"
                  className="rounded-md bg-gold px-4 py-2 text-black transition-colors hover:bg-gold/80"
                >
                  {t('home.products.viewAll')}
                </Link>
              </div>
            </div>

            {/* PVC Flooring */}
            <div className="group relative overflow-hidden rounded-lg">
              <div className="aspect-w-16 aspect-h-9 h-64 w-full">
                <img
                  src="/images/pvc-flooring.jpg"
                  alt="PVC Flooring"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {t('home.products.categories.pvcFlooring.title')}
                </h3>
                <p className="mb-4 text-center text-white">
                  {t('home.products.categories.pvcFlooring.description')}
                </p>
                <Link
                  to="/gallery?category=pvc-flooring"
                  className="rounded-md bg-gold px-4 py-2 text-black transition-colors hover:bg-gold/80"
                >
                  {t('home.products.viewAll')}
                </Link>
              </div>
            </div>

            {/* Office Curtains */}
            <div className="group relative overflow-hidden rounded-lg">
              <div className="aspect-w-16 aspect-h-9 h-64 w-full">
                <img
                  src="/images/office-curtain.jpg"
                  alt="Office Curtains"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 p-4 opacity-0 transition-opacity group-hover:opacity-100">
                <h3 className="mb-2 text-2xl font-bold text-white">
                  {t('home.products.categories.officeCurtains.title')}
                </h3>
                <p className="mb-4 text-center text-white">
                  {t('home.products.categories.officeCurtains.description')}
                </p>
                <Link
                  to="/gallery?category=office-curtains"
                  className="rounded-md bg-gold px-4 py-2 text-black transition-colors hover:bg-gold/80"
                >
                  {t('home.products.viewAll')}
                </Link>
              </div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="rounded-md bg-gold px-6 py-3 text-black transition-transform hover:scale-105"
            >
              {t('home.products.viewAll')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage