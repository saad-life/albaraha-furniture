import React from 'react'

type BadgeVariant = 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'info'
type BadgeSize = 'sm' | 'md' | 'lg'

interface BadgeProps {
  children: React.ReactNode
  variant?: BadgeVariant
  size?: BadgeSize
  className?: string
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  className = ''
}) => {
  const getVariantClasses = (): string => {
    switch (variant) {
      case 'primary':
        return 'bg-blue-100 text-blue-800'
      case 'success':
        return 'bg-green-100 text-green-800'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800'
      case 'danger':
        return 'bg-red-100 text-red-800'
      case 'info':
        return 'bg-indigo-100 text-indigo-800'
      case 'default':
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getSizeClasses = (): string => {
    switch (size) {
      case 'sm':
        return 'text-xs px-2 py-0.5'
      case 'lg':
        return 'text-sm px-3 py-1'
      case 'md':
      default:
        return 'text-xs px-2.5 py-0.5'
    }
  }

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ${getVariantClasses()} ${getSizeClasses()} ${className}`}
    >
      {children}
    </span>
  )
}

export default Badge