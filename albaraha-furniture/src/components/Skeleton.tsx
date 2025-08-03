import React from 'react'

interface SkeletonProps {
  className?: string
  height?: string | number
  width?: string | number
  borderRadius?: string
  animation?: 'pulse' | 'wave' | 'none'
}

const Skeleton: React.FC<SkeletonProps> = ({
  className = '',
  height,
  width,
  borderRadius = '0.25rem',
  animation = 'pulse'
}) => {
  const getAnimationClass = () => {
    switch (animation) {
      case 'pulse':
        return 'animate-pulse'
      case 'wave':
        return 'skeleton-wave'
      case 'none':
      default:
        return ''
    }
  }

  const style: React.CSSProperties = {
    height: height,
    width: width,
    borderRadius
  }

  return (
    <div
      className={`bg-gray-200 ${getAnimationClass()} ${className}`}
      style={style}
      aria-hidden="true"
    />
  )
}

// Specialized skeleton components for common use cases
export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({
  lines = 1,
  className = ''
}) => {
  return (
    <div className={`space-y-2 ${className}`}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className="h-4"
          width={i === lines - 1 && lines > 1 ? '80%' : '100%'}
        />
      ))}
    </div>
  )
}

export const SkeletonCircle: React.FC<{ size?: string | number; className?: string }> = ({
  size = '2.5rem',
  className = ''
}) => {
  return (
    <Skeleton
      height={size}
      width={size}
      borderRadius="9999px"
      className={className}
    />
  )
}

export const SkeletonAvatar: React.FC<{ size?: string | number; className?: string }> = ({
  size = '2.5rem',
  className = ''
}) => {
  return <SkeletonCircle size={size} className={className} />
}

export const SkeletonButton: React.FC<{
  width?: string | number
  height?: string | number
  className?: string
}> = ({ width = '5rem', height = '2.5rem', className = '' }) => {
  return (
    <Skeleton
      width={width}
      height={height}
      className={className}
    />
  )
}

export const SkeletonCard: React.FC<{ className?: string }> = ({ className = '' }) => {
  return (
    <div className={`space-y-4 rounded-md border border-gray-200 p-4 ${className}`}>
      <Skeleton className="h-32 w-full" />
      <SkeletonText lines={3} />
      <div className="flex justify-between">
        <SkeletonButton width="30%" />
        <SkeletonCircle size="2rem" />
      </div>
    </div>
  )
}

export default Skeleton