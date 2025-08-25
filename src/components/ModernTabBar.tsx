import { motion } from "motion/react";

interface TabOption {
  id: string;
  label: string;
  count?: number;
}

interface ModernTabBarProps {
  tabs: TabOption[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export function ModernTabBar({ tabs, activeTab, onTabChange, className = "" }: ModernTabBarProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Tab Container */}
      <div className="relative glassmorphism rounded-2xl p-1.5 backdrop-blur-xl bg-gradient-to-r from-white/10 via-white/5 to-white/10 border border-white/20 shadow-lg shadow-purple-500/10">
        <div className="grid grid-cols-3 gap-1 relative">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            
            return (
              <motion.button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`
                  relative px-3 py-3 sm:px-4 rounded-xl font-medium text-xs sm:text-sm
                  transition-all duration-300 ease-out
                  flex items-center justify-center gap-1.5 sm:gap-2 min-w-0
                  ${isActive
                    ? "text-white shadow-lg transform scale-[1.02] shadow-purple-500/20"
                    : "text-white/70 hover:text-white/90 hover:bg-white/5 hover:shadow-md hover:shadow-white/10"
                  }
                `}
                whileHover={{ 
                  scale: isActive ? 1.02 : 1.05,
                  filter: isActive ? "brightness(1.1)" : "brightness(1.2)"
                }}
                whileTap={{ scale: 0.98 }}
                layout
                aria-pressed={isActive}
                role="tab"
              >
                {/* Active Background */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-purple-500 via-pink-500 to-purple-600 shadow-lg shadow-purple-500/25"
                    initial={false}
                    transition={{
                      type: "spring",
                      stiffness: 500,
                      damping: 30
                    }}
                  />
                )}
                
                {/* Hover Glow Effect */}
                {!isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-white/5 to-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300"
                    initial={false}
                  />
                )}
                
                {/* Tab Content */}
                <span className="relative z-10 select-none truncate flex-1 text-center">
                  {tab.label}
                </span>
                
                {/* Optional Count Badge */}
                {tab.count !== undefined && (
                  <motion.span
                    className={`
                      relative z-10 text-xs px-1.5 py-0.5 rounded-full flex-shrink-0
                      ${isActive
                        ? "bg-white/20 text-white shadow-sm"
                        : "bg-white/10 text-white/60"
                      }
                    `}
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.1 }}
                  >
                    {tab.count}
                  </motion.span>
                )}
              </motion.button>
            );
          })}
        </div>
        
        {/* Ambient Glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-2xl blur-sm -z-10 opacity-50" />
        
        {/* Enhanced Glow on Hover */}
        <motion.div 
          className="absolute -inset-2 bg-gradient-to-r from-purple-500/10 via-pink-500/10 to-purple-500/10 rounded-3xl blur-md -z-20 opacity-0"
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </div>
  );
}