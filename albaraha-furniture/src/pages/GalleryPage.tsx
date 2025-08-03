import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useLanguage } from '../contexts/LanguageContext'
import { X } from 'lucide-react'

// Define gallery item type
interface GalleryItem {
  id: number
  category: string
  image: string
  title: string
  description: string
}

// Sample gallery data
const galleryItems: GalleryItem[] = [
  {
    id: 1,
    category: 'sofas',
    image: '/images/sofa-1.jpg',
    title: 'Luxury Sofa Set',
    description: 'Elegant and comfortable sofa set for your living room.',
  },
  {
    id: 2,
    category: 'sofas',
    image: '/images/sofa-2.jpg',
    title: 'Modern Sectional Sofa',
    description: 'Contemporary sectional sofa with premium upholstery.',
  },
  {
    id: 3,
    category: 'carpets',
    image: '/images/carpet-1.jpg',
    title: 'Persian Carpet',
    description: 'Handcrafted Persian carpet with intricate designs.',
  },
  {
    id: 4,
    category: 'carpets',
    image: '/images/carpet-2.jpg',
    title: 'Modern Area Rug',
    description: 'Contemporary area rug for modern interiors.',
  },
  {
    id: 5,
    category: 'curtains',
    image: '/images/curtain-1.jpg',
    title: 'Luxury Curtains',
    description: 'Elegant curtains for your living room or bedroom.',
  },
  {
    id: 6,
    category: 'curtains',
    image: '/images/curtain-2.jpg',
    title: 'Blackout Curtains',
    description: 'Premium blackout curtains for better sleep and privacy.',
  },
  {
    id: 7,
    category: 'pvc-flooring',
    image: '/images/pvc-flooring-1.jpg',
    title: 'Wood-Look PVC Flooring',
    description: 'Durable PVC flooring with wood-like appearance.',
  },
  {
    id: 8,
    category: 'pvc-flooring',
    image: '/images/pvc-flooring-2.jpg',
    title: 'Marble-Look PVC Flooring',
    description: 'Elegant PVC flooring with marble-like appearance.',
  },
  {
    id: 9,
    category: 'office-curtains',
    image: '/images/office-curtain-1.jpg',
    title: 'Office Blinds',
    description: 'Professional blinds for office environments.',
  },
  {
    id: 10,
    category: 'office-curtains',
    image: '/images/office-curtain-2.jpg',
    title: 'Office Drapes',
    description: 'Elegant drapes for executive offices.',
  },
]

const GalleryPage = () => {
  const { t } = useLanguage()
  const [searchParams, setSearchParams] = useSearchParams()
  const [selectedCategory, setSelectedCategory] = useState<string>('all')
  const [filteredItems, setFilteredItems] = useState<GalleryItem[]>(galleryItems)
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null)

  // Get category from URL params on initial load
  useEffect(() => {
    const category = searchParams.get('category')
    if (category) {
      setSelectedCategory(category)
    }
  }, [])

  // Filter items when category changes
  useEffect(() => {
    if (selectedCategory === 'all') {
      setFilteredItems(galleryItems)
    } else {
      setFilteredItems(galleryItems.filter(item => item.category === selectedCategory))
    }

    // Update URL params
    if (selectedCategory === 'all') {
      searchParams.delete('category')
    } else {
      searchParams.set('category', selectedCategory)
    }
    setSearchParams(searchParams)
  }, [selectedCategory])

  // Handle category change
  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category)
  }

  // Open item modal
  const openItemModal = (item: GalleryItem) => {
    setSelectedItem(item)
    document.body.style.overflow = 'hidden' // Prevent scrolling when modal is open
  }

  // Close item modal
  const closeItemModal = () => {
    setSelectedItem(null)
    document.body.style.overflow = 'auto' // Re-enable scrolling
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Gallery Header */}
      <div className="bg-black py-16 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="mb-4 text-4xl font-bold">{t('gallery.title')}</h1>
          <p className="mx-auto max-w-2xl text-lg">{t('gallery.description')}</p>
        </div>
      </div>

      {/* Category Filters */}
      <div className="container mx-auto py-8">
        <div className="mb-8 flex flex-wrap justify-center gap-4">
          <button
            onClick={() => handleCategoryChange('all')}
            className={`rounded-full px-6 py-2 ${selectedCategory === 'all' ? 'bg-gold text-black' : 'bg-gray-200 text-gray-800'}`}
          >
            {t('gallery.filter.all')}
          </button>
          <button
            onClick={() => handleCategoryChange('sofas')}
            className={`rounded-full px-6 py-2 ${selectedCategory === 'sofas' ? 'bg-gold text-black' : 'bg-gray-200 text-gray-800'}`}
          >
            {t('gallery.filter.sofas')}
          </button>
          <button
            onClick={() => handleCategoryChange('carpets')}
            className={`rounded-full px-6 py-2 ${selectedCategory === 'carpets' ? 'bg-gold text-black' : 'bg-gray-200 text-gray-800'}`}
          >
            {t('gallery.filter.carpets')}
          </button>
          <button
            onClick={() => handleCategoryChange('curtains')}
            className={`rounded-full px-6 py-2 ${selectedCategory === 'curtains' ? 'bg-gold text-black' : 'bg-gray-200 text-gray-800'}`}
          >
            {t('gallery.filter.curtains')}
          </button>
          <button
            onClick={() => handleCategoryChange('pvc-flooring')}
            className={`rounded-full px-6 py-2 ${selectedCategory === 'pvc-flooring' ? 'bg-gold text-black' : 'bg-gray-200 text-gray-800'}`}
          >
            {t('gallery.filter.pvcFlooring')}
          </button>
          <button
            onClick={() => handleCategoryChange('office-curtains')}
            className={`rounded-full px-6 py-2 ${selectedCategory === 'office-curtains' ? 'bg-gold text-black' : 'bg-gray-200 text-gray-800'}`}
          >
            {t('gallery.filter.officeCurtains')}
          </button>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {filteredItems.map(item => (
            <div
              key={item.id}
              className="group cursor-pointer overflow-hidden rounded-lg shadow-lg transition-transform hover:scale-105"
              onClick={() => openItemModal(item)}
            >
              <div className="aspect-w-1 aspect-h-1 h-64 w-full">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="bg-white p-4">
                <h3 className="text-lg font-semibold">{item.title}</h3>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredItems.length === 0 && (
          <div className="my-12 text-center">
            <p className="text-lg text-gray-600">No items found in this category.</p>
          </div>
        )}
      </div>

      {/* Item Modal */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4">
          <div className="relative max-h-[90vh] max-w-4xl overflow-auto rounded-lg bg-white">
            <button
              onClick={closeItemModal}
              className="absolute right-4 top-4 rounded-full bg-black/50 p-2 text-white transition-colors hover:bg-black"
              aria-label="Close"
            >
              <X size={24} />
            </button>
            <div className="aspect-w-16 aspect-h-9 h-[50vh] w-full">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="h-full w-full object-contain"
              />
            </div>
            <div className="p-6">
              <h2 className="mb-2 text-2xl font-bold">{selectedItem.title}</h2>
              <p className="text-gray-600">{selectedItem.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default GalleryPage