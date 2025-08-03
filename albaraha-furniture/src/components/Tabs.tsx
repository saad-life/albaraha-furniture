import React, { useState } from 'react'

interface Tab {
  id: string
  label: React.ReactNode
  content: React.ReactNode
  disabled?: boolean
}

interface TabsProps {
  tabs: Tab[]
  defaultTabId?: string
  onChange?: (tabId: string) => void
  className?: string
  tabClassName?: string
  activeTabClassName?: string
  disabledTabClassName?: string
  contentClassName?: string
}

const Tabs: React.FC<TabsProps> = ({
  tabs,
  defaultTabId,
  onChange,
  className = '',
  tabClassName = '',
  activeTabClassName = '',
  disabledTabClassName = '',
  contentClassName = ''
}) => {
  const [activeTabId, setActiveTabId] = useState<string>(
    defaultTabId || (tabs.length > 0 ? tabs[0].id : '')
  )

  const handleTabClick = (tabId: string, disabled?: boolean) => {
    if (disabled) return
    
    setActiveTabId(tabId)
    if (onChange) {
      onChange(tabId)
    }
  }

  const activeTab = tabs.find(tab => tab.id === activeTabId)

  return (
    <div className={`w-full ${className}`}>
      <div className="mb-4 flex border-b border-gray-200">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => handleTabClick(tab.id, tab.disabled)}
            className={`relative inline-block px-5 py-2.5 text-sm font-medium ${tab.id === activeTabId
              ? `text-gold border-b-2 border-gold ${activeTabClassName}`
              : tab.disabled
                ? `text-gray-400 cursor-not-allowed ${disabledTabClassName}`
                : `text-gray-500 hover:text-gray-700 hover:border-gray-300 ${tabClassName}`
              }`}
            disabled={tab.disabled}
            aria-selected={tab.id === activeTabId}
            role="tab"
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className={`py-4 ${contentClassName}`}>
        {activeTab && activeTab.content}
      </div>
    </div>
  )
}

export default Tabs

// For more granular control, also export Tab components
export const TabList: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className = '' }) => {
  return (
    <div className={`mb-4 flex border-b border-gray-200 ${className}`}>
      {children}
    </div>
  )
}

export const TabButton: React.FC<{
  children: React.ReactNode
  isActive?: boolean
  disabled?: boolean
  onClick?: () => void
  className?: string
}> = ({ children, isActive = false, disabled = false, onClick, className = '' }) => {
  return (
    <button
      onClick={disabled ? undefined : onClick}
      className={`relative inline-block px-5 py-2.5 text-sm font-medium ${isActive
        ? 'text-gold border-b-2 border-gold'
        : disabled
          ? 'text-gray-400 cursor-not-allowed'
          : 'text-gray-500 hover:text-gray-700 hover:border-gray-300'
        } ${className}`}
      disabled={disabled}
      aria-selected={isActive}
      role="tab"
    >
      {children}
    </button>
  )
}

export const TabPanel: React.FC<{
  children: React.ReactNode
  className?: string
}> = ({ children, className = '' }) => {
  return (
    <div className={`py-4 ${className}`}>
      {children}
    </div>
  )
}