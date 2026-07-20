import { useRef } from 'react'
import { motion } from 'framer-motion'
import { cn } from '../utils/cn'

/**
 * Accessible tab switcher with a Framer Motion shared-element sliding
 * indicator. `layoutId` is scoped by `layoutGroupId` so multiple
 * TabSwitcher instances on the same page don't fight over one indicator.
 */
export default function TabSwitcher({ tabs, activeTab, onChange, layoutGroupId = 'tab-switcher' }) {
  const tabRefs = useRef({})

  const handleKeyDown = (event, index) => {
    const lastIndex = tabs.length - 1
    let nextIndex = null

    if (event.key === 'ArrowRight') nextIndex = index === lastIndex ? 0 : index + 1
    if (event.key === 'ArrowLeft') nextIndex = index === 0 ? lastIndex : index - 1
    if (event.key === 'Home') nextIndex = 0
    if (event.key === 'End') nextIndex = lastIndex

    if (nextIndex !== null) {
      event.preventDefault()
      const nextTab = tabs[nextIndex]
      onChange(nextTab.id)
      tabRefs.current[nextTab.id]?.focus()
    }
  }

  return (
    <div
      role="tablist"
      aria-label="Content filter"
      className="scrollbar-none flex w-full max-w-full shrink-0 snap-x snap-mandatory gap-1.5 overflow-x-auto rounded-full border border-white/10 bg-white/[0.03] p-1.5 sm:w-fit sm:overflow-visible"
    >
      {tabs.map((tab, index) => {
        const isActive = tab.id === activeTab
        return (
          <button
            key={tab.id}
            ref={(node) => {
              tabRefs.current[tab.id] = node
            }}
            role="tab"
            type="button"
            id={`tab-${layoutGroupId}-${tab.id}`}
            aria-selected={isActive}
            aria-controls={`panel-${layoutGroupId}-${tab.id}`}
            tabIndex={isActive ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={cn(
              'relative shrink-0 snap-start rounded-full px-4 py-2 text-sm font-medium transition-colors focus-visible:ring-offset-0',
              isActive ? 'text-white' : 'text-white/50 hover:text-white/80'
            )}
          >
            {isActive && (
              <motion.span
                layoutId={`${layoutGroupId}-active-pill`}
                className="absolute inset-0 rounded-full bg-accent shadow-glow-sm"
                transition={{ type: 'spring', stiffness: 400, damping: 32 }}
              />
            )}
            <span className="relative z-10">{tab.label}</span>
          </button>
        )
      })}
    </div>
  )
}
