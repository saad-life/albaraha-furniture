import React from 'react'

type AvatarSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl'
type AvatarStatus = 'online' | 'offline' | 'away' | 'busy'

interface AvatarProps {
  src?: string
  alt?: string
  name?: string
  size?: AvatarSize
  status?: AvatarStatus
  className?: string
  showStatus?: boolean
}

const Avatar: React.FC<AvatarProps> = ({
  src,
  alt = '',
  name,
  size = 'md',
  status,
  className = '',
  showStatus = false
}) => {
  const getSizeClasses = (): string => {
    switch (size) {
      case 'xs':
        return 'h-6 w-6 text-xs'
      case 'sm':
        return 'h-8 w-8 text-sm'
      case 'md':
        return 'h-10 w-10 text-base'
      case 'lg':
        return 'h-12 w-12 text-lg'
      case 'xl':
        return 'h-16 w-16 text-xl'
      default:
        return 'h-10 w-10 text-base'
    }
  }

  const getStatusClasses = (): string => {
    switch (status) {
      case 'online':
        return 'bg-green-500'
      case 'offline':
        return 'bg-gray-400'
      case 'away':
        return 'bg-yellow-500'
      case 'busy':
        return 'bg-red-500'
      default:
        return 'bg-gray-400'
    }
  }

  const getStatusSizeClasses = (): string => {
    switch (size) {
      case 'xs':
        return 'h-1.5 w-1.5'
      case 'sm':
        return 'h-2 w-2'
      case 'md':
        return 'h-2.5 w-2.5'
      case 'lg':
        return 'h-3 w-3'
      case 'xl':
        return 'h-3.5 w-3.5'
      default:
        return 'h-2.5 w-2.5'
    }
  }

  // Generate initials from name
  const getInitials = (): string => {
    if (!name) return ''
    
    const nameParts = name.split(' ').filter(Boolean)
    if (nameParts.length === 0) return ''
    
    if (nameParts.length === 1) {
      return nameParts[0].charAt(0).toUpperCase()
    }
    
    return `${nameParts[0].charAt(0)}${nameParts[nameParts.length - 1].charAt(0)}`.toUpperCase()
  }

  return (
    <div className={`relative inline-flex ${className}`}>
      {src ? (
        <img
          src={src}
          alt={alt}
          className={`rounded-full object-cover ${getSizeClasses()}`}
        />
      ) : (
        <div
          className={`flex items-center justify-center rounded-full bg-gray-200 font-medium text-gray-600 ${getSizeClasses()}`}
          aria-label={name || 'Avatar'}
        >
          {getInitials()}
        </div>
      )}
      
      {showStatus && status && (
        <span
          className={`absolute bottom-0 right-0 block rounded-full ring-2 ring-white ${getStatusClasses()} ${getStatusSizeClasses()}`}
        />
      )}
    </div>
  )
}

export default Avatar

// Avatar Group component for displaying multiple avatars
export const AvatarGroup: React.FC<{
  children: React.ReactNode
  max?: number
  size?: AvatarSize
  className?: string
}> = ({ children, max, size = 'md', className = '' }) => {
  const childrenArray = React.Children.toArray(children)
  const totalAvatars = childrenArray.length
  const visibleAvatars = max ? childrenArray.slice(0, max) : childrenArray
  const remainingAvatars = max && totalAvatars > max ? totalAvatars - max : 0

  const getSizeClasses = (): string => {
    switch (size) {
      case 'xs':
        return 'h-6 w-6 text-xs -ml-1.5'
      case 'sm':
        return 'h-8 w-8 text-sm -ml-2'
      case 'md':
        return 'h-10 w-10 text-base -ml-2.5'
      case 'lg':
        return 'h-12 w-12 text-lg -ml-3'
      case 'xl':
        return 'h-16 w-16 text-xl -ml-4'
      default:
        return 'h-10 w-10 text-base -ml-2.5'
    }
  }

  return (
    <div className={`flex ${className}`}>
      {visibleAvatars.map((child, index) => (
        <div
          key={index}
          className={`${index > 0 ? getSizeClasses() : ''} ring-2 ring-white rounded-full`}
        >
          {child}
        </div>
      ))}
      
      {remainingAvatars > 0 && (
        <div
          className={`flex items-center justify-center rounded-full bg-gray-200 text-gray-600 font-medium ring-2 ring-white ${getSizeClasses()}`}
        >
          +{remainingAvatars}
        </div>
      )}
    </div>
  )
}