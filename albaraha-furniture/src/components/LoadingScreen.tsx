import React from 'react'
import LoadingSpinner from './LoadingSpinner'

interface LoadingScreenProps {
  message?: string
}

const LoadingScreen: React.FC<LoadingScreenProps> = ({ message = 'Loading...' }) => {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black bg-opacity-80">
      <div className="flex flex-col items-center justify-center space-y-4 rounded-lg bg-white p-8 shadow-xl">
        <LoadingSpinner size="large" />
        <p className="text-lg font-medium text-gray-700">{message}</p>
      </div>
    </div>
  )
}

export default LoadingScreen