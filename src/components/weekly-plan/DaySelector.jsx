import { cn } from '@utils/cn';
import { Icon } from '@components/ui/Icon';

const DAYS = [
  { id: 'monday', label: 'Mon', fullLabel: 'Monday' },
  { id: 'tuesday', label: 'Tue', fullLabel: 'Tuesday' },
  { id: 'wednesday', label: 'Wed', fullLabel: 'Wednesday' },
  { id: 'thursday', label: 'Thu', fullLabel: 'Thursday' },
  { id: 'friday', label: 'Fri', fullLabel: 'Friday' },
  { id: 'saturday', label: 'Sat', fullLabel: 'Saturday' },
  { id: 'sunday', label: 'Sun', fullLabel: 'Sunday' },
];

/**
 * Day selector for weekly plan
 * @param {Object} props
 * @param {string[]} props.selectedDays - Array of selected day IDs
 * @param {Function} props.onToggleDay - Day toggle handler
 * @param {string} [props.className] - Additional classes
 */
export function DaySelector({ selectedDays, onToggleDay, className }) {
  return (
    <div className={cn('grid grid-cols-7 gap-2', className)}>
      {DAYS.map((day) => {
        const isSelected = selectedDays.includes(day.id);
        
        return (
          <button
            key={day.id}
            onClick={() => onToggleDay(day.id)}
            className={cn(
              'flex flex-col items-center justify-center p-3 rounded-2xl transition-all duration-200',
              isSelected
                ? 'bg-secondary-container text-on-secondary-container'
                : 'bg-surface-container text-on-surface-variant hover:bg-surface-container-high'
            )}
          >
            <span className="text-xs font-bold uppercase mb-1">{day.label}</span>
            {isSelected && (
              <Icon name="check" size="sm" filled />
            )}
          </button>
        );
      })}
    </div>
  );
}
