import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLanguage } from '../contexts/LanguageContext'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  className = ''
}) => {
  const { direction } = useLanguage()
  const isRTL = direction === 'rtl'

  // Don't render pagination if there's only one page
  if (totalPages <= 1) return null

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pageNumbers = []
    const maxPagesToShow = 5

    if (totalPages <= maxPagesToShow) {
      // If total pages is less than max pages to show, display all pages
      for (let i = 1; i <= totalPages; i++) {
        pageNumbers.push(i)
      }
    } else {
      // Always include first page, last page, current page, and pages adjacent to current page
      const firstPage = 1
      const lastPage = totalPages

      // Add first page
      pageNumbers.push(firstPage)

      // Add ellipsis if needed
      if (currentPage > 3) {
        pageNumbers.push(-1) // -1 represents ellipsis
      }

      // Add pages around current page
      const startPage = Math.max(2, currentPage - 1)
      const endPage = Math.min(totalPages - 1, currentPage + 1)

      for (let i = startPage; i <= endPage; i++) {
        if (i !== firstPage && i !== lastPage) {
          pageNumbers.push(i)
        }
      }

      // Add ellipsis if needed
      if (currentPage < totalPages - 2) {
        pageNumbers.push(-2) // -2 represents ellipsis
      }

      // Add last page
      if (lastPage !== firstPage) {
        pageNumbers.push(lastPage)
      }
    }

    return pageNumbers
  }

  const pageNumbers = getPageNumbers()

  return (
    <nav className={`flex justify-center ${className}`} aria-label="Pagination">
      <ul className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
        {/* Previous button */}
        <li>
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={`flex h-10 w-10 items-center justify-center rounded-md ${currentPage === 1 ? 'cursor-not-allowed text-gray-400' : 'text-gray-700 hover:bg-gray-100'}`}
            aria-label="Previous page"
          >
            {isRTL ? <ChevronRight className="h-5 w-5" /> : <ChevronLeft className="h-5 w-5" />}
          </button>
        </li>

        {/* Page numbers */}
        {pageNumbers.map((pageNumber, index) => {
          // Render ellipsis
          if (pageNumber < 0) {
            return (
              <li key={`ellipsis-${index}`}>
                <span className="flex h-10 w-10 items-center justify-center text-gray-500">
                  &hellip;
                </span>
              </li>
            )
          }

          // Render page number
          return (
            <li key={pageNumber}>
              <button
                onClick={() => onPageChange(pageNumber)}
                className={`flex h-10 w-10 items-center justify-center rounded-md ${pageNumber === currentPage ? 'bg-gold text-white' : 'text-gray-700 hover:bg-gray-100'}`}
                aria-label={`Page ${pageNumber}`}
                aria-current={pageNumber === currentPage ? 'page' : undefined}
              >
                {pageNumber}
              </button>
            </li>
          )
        })}

        {/* Next button */}
        <li>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={`flex h-10 w-10 items-center justify-center rounded-md ${currentPage === totalPages ? 'cursor-not-allowed text-gray-400' : 'text-gray-700 hover:bg-gray-100'}`}
            aria-label="Next page"
          >
            {isRTL ? <ChevronLeft className="h-5 w-5" /> : <ChevronRight className="h-5 w-5" />}
          </button>
        </li>
      </ul>
    </nav>
  )
}

export default Pagination