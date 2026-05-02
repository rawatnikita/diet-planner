import { cn } from '@utils/cn';
import { Icon } from '@components/ui/Icon';
import { NavTabs } from '@types';

const navItems = [
  { id: NavTabs.JOURNAL, label: 'Diet Plan', icon: 'restaurant' },
  { id: NavTabs.EXPLORE, label: 'Explore', icon: 'search' },
  { id: NavTabs.STATS, label: 'Stats', icon: 'insights' },
  { id: NavTabs.PROFILE, label: 'Profile', icon: 'person' },
];

/**
 * Bottom Navigation Bar with glassmorphism effect
 * Based on the "Glass & Gradient Rule" from design system
 * 
 * @param {Object} props
 * @param {string} props.activeTab - Currently active tab
 * @param {Function} props.onTabChange - Tab change handler
 */
export function BottomNavigation({ activeTab, onTabChange }) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-4 pb-10 pt-4 bg-surface/90 backdrop-blur-2xl safe-area-pb">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        
        return (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={cn(
              'flex flex-col items-center justify-center px-4 py-2 transition-all duration-300',
              isActive
                ? 'bg-secondary-container text-on-secondary-container rounded-full'
                : 'text-on-surface-variant hover:opacity-70'
            )}
          >
            <Icon 
              name={item.icon} 
              size="sm" 
              filled={isActive}
              className={cn(
                isActive && "[font-variation-settings:'FILL'_1]"
              )}
            />
            <span className={cn(
              'font-headline font-bold text-[11px] mt-0.5',
              isActive ? 'text-on-secondary-container' : 'text-on-surface-variant'
            )}>
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
