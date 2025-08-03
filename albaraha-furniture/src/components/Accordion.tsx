import React, { useState } from 'react'
import { ChevronDown } from 'lucide-react'

interface AccordionItemProps {
  title: React.ReactNode
  children: React.ReactNode
  defaultOpen?: boolean
  className?: string
  titleClassName?: string
  contentClassName?: string
}

export const AccordionItem: React.FC<AccordionItemProps> = ({
  title,
  children,
  defaultOpen = false,
  className = '',
  titleClassName = '',
  contentClassName = ''
}) => {
  const [isOpen, setIsOpen] = useState(defaultOpen)

  const toggleAccordion = () => {
    setIsOpen(!isOpen)
  }

  return (
    <div className={`border-b border-gray-200 ${className}`}>
      <button
        type="button"
        className={`flex w-full items-center justify-between py-4 text-left text-sm font-medium text-gray-900 hover:text-gold focus:outline-none ${titleClassName}`}
        onClick={toggleAccordion}
        aria-expanded={isOpen}
      >
        <span>{title}</span>
        <ChevronDown
          className={`h-5 w-5 text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180 transform' : ''}`}
        />
      </button>
      <div
        className={`overflow-hidden transition-all duration-200 ${isOpen ? 'max-h-96' : 'max-h-0'}`}
      >
        <div className={`pb-4 pt-2 ${contentClassName}`}>{children}</div>
      </div>
    </div>
  )
}

interface AccordionProps {
  children: React.ReactNode
  className?: string
  allowMultiple?: boolean
}

const Accordion: React.FC<AccordionProps> = ({
  children,
  className = '',
  allowMultiple = false
}) => {
  // If allowMultiple is false, we would need to track which item is open
  // and close others when a new one is opened
  // This implementation is simplified and doesn't handle that case
  // For a complete implementation, we would need to use React context
  
  return (
    <div className={`divide-y divide-gray-200 rounded-md border border-gray-200 ${className}`}>
      {children}
    </div>
  )
}

export default Accordion