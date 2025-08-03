import React, { useState, useEffect } from 'react'
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react'

export type ToastType = 'success' | 'error' | 'info'

interface ToastProps {
  message: string
  type?: ToastType
  duration?: number
  onClose?: () => void
  isVisible: boolean
}

const Toast: React.FC<ToastProps> = ({
  message,
  type = 'info',
  duration = 3000,
  onClose,
  isVisible
}) => {
  const [isClosing, setIsClosing] = useState(false)

  useEffect(() => {
    if (isVisible && duration > 0) {
      const timer = setTimeout(() => {
        setIsClosing(true)
        setTimeout(() => {
          if (onClose) onClose()
          setIsClosing(false)
        }, 300) // Animation duration
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [isVisible, duration, onClose])

  const handleClose = () => {
    setIsClosing(true)
    setTimeout(() => {
      if (onClose) onClose()
      setIsClosing(false)
    }, 300) // Animation duration
  }

  if (!isVisible) return null

  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />
      case 'error':
        return <AlertCircle className="h-5 w-5 text-red-500" />
      case 'info':
      default:
        return <Info className="h-5 w-5 text-blue-500" />
    }
  }

  const getBackgroundColor = () => {
    switch (type) {
      case 'success':
        return 'bg-green-50 border-green-200'
      case 'error':
        return 'bg-red-50 border-red-200'
      case 'info':
      default:
        return 'bg-blue-50 border-blue-200'
    }
  }

  return (
    <div
      className={`fixed bottom-4 right-4 z-50 flex items-center justify-between rounded-md border p-4 shadow-md transition-all duration-300 ${getBackgroundColor()} ${
        isClosing ? 'translate-y-2 opacity-0' : 'translate-y-0 opacity-100'
      }`}
      role="alert"
    >
      <div className="flex items-center">
        {getIcon()}
        <div className="ml-3 text-sm font-medium text-gray-800">{message}</div>
      </div>
      <button
        onClick={handleClose}
        className="ml-4 inline-flex h-5 w-5 items-center justify-center rounded-full text-gray-400 hover:bg-gray-200 hover:text-gray-500 focus:outline-none"
        aria-label="Close"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

export default Toast