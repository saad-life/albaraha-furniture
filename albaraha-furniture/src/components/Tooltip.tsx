import React, { useState, useRef, useEffect } from 'react'

type TooltipPosition = 'top' | 'right' | 'bottom' | 'left'

interface TooltipProps {
  children: React.ReactNode
  content: React.ReactNode
  position?: TooltipPosition
  delay?: number
  className?: string
}

const Tooltip: React.FC<TooltipProps> = ({
  children,
  content,
  position = 'top',
  delay = 300,
  className = ''
}) => {
  const [isVisible, setIsVisible] = useState(false)
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const tooltipRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<NodeJS.Timeout | null>(null)

  const calculatePosition = () => {
    if (!triggerRef.current || !tooltipRef.current) return

    const triggerRect = triggerRef.current.getBoundingClientRect()
    const tooltipRect = tooltipRef.current.getBoundingClientRect()

    let top = 0
    let left = 0

    switch (position) {
      case 'top':
        top = -tooltipRect.height - 8
        left = (triggerRect.width - tooltipRect.width) / 2
        break
      case 'right':
        top = (triggerRect.height - tooltipRect.height) / 2
        left = triggerRect.width + 8
        break
      case 'bottom':
        top = triggerRect.height + 8
        left = (triggerRect.width - tooltipRect.width) / 2
        break
      case 'left':
        top = (triggerRect.height - tooltipRect.height) / 2
        left = -tooltipRect.width - 8
        break
    }

    setTooltipPosition({ top, left })
  }

  const handleMouseEnter = () => {
    timerRef.current = setTimeout(() => {
      setIsVisible(true)
      // Calculate position after tooltip is visible
      setTimeout(calculatePosition, 0)
    }, delay)
  }

  const handleMouseLeave = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
    setIsVisible(false)
  }

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [])

  // Recalculate position when content changes
  useEffect(() => {
    if (isVisible) {
      calculatePosition()
    }
  }, [content, isVisible])

  // Get position-specific classes
  const getPositionClasses = () => {
    switch (position) {
      case 'top':
        return 'bottom-full mb-2'
      case 'right':
        return 'left-full ml-2'
      case 'bottom':
        return 'top-full mt-2'
      case 'left':
        return 'right-full mr-2'
      default:
        return 'bottom-full mb-2'
    }
  }

  return (
    <div
      className="relative inline-block"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      ref={triggerRef}
    >
      {children}
      {isVisible && (
        <div
          ref={tooltipRef}
          className={`absolute z-50 whitespace-nowrap rounded bg-gray-800 px-2 py-1 text-xs text-white shadow-lg ${getPositionClasses()} ${className}`}
          style={{
            top: `${tooltipPosition.top}px`,
            left: `${tooltipPosition.left}px`,
          }}
        >
          {content}
          {/* Arrow */}
          <div
            className={`absolute h-2 w-2 rotate-45 bg-gray-800 ${position === 'top' ? 'bottom-[-4px]' : position === 'right' ? 'left-[-4px]' : position === 'bottom' ? 'top-[-4px]' : 'right-[-4px]'} ${position === 'top' || position === 'bottom' ? 'left-1/2 -translate-x-1/2' : 'top-1/2 -translate-y-1/2'}`}
          />
        </div>
      )}
    </div>
  )
}

export default Tooltip