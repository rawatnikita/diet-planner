import { cn } from '@utils/cn';
import { Badge } from '@components/ui/Badge';
import { formatCalories } from '@utils/formatters';

/**
 * Small meal preview card for weekly planning
 * @param {Object} props
 * @param {import('../../types').Meal} props.meal - Meal data
 * @param {boolean} [props.selected=false] - Whether card is selected
 * @param {Function} [props.onClick] - Click handler
 * @param {string} [props.className] - Additional classes
 */
export function MealPreviewCard({ meal, selected, onClick, className }) {
  const categoryColors = {
    breakfast: 'secondary',
    lunch: 'primary',
    dinner: 'tertiary',
    snack: 'outline',
  };
  
  return (
    <div
      onClick={onClick}
      className={cn(
        'relative flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 cursor-pointer',
        selected
          ? 'bg-secondary-container/30 border-2 border-secondary'
          : 'bg-surface-container border-2 border-transparent hover:bg-surface-container-high',
        className
      )}
    >
      {/* Thumbnail */}
      <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
        <img
          src={meal.imageUrl}
          alt={meal.name}
          className="w-full h-full object-cover"
        />
      </div>
      
      {/* Info */}
      <div className="flex-1 min-w-0">
        <Badge 
          variant={categoryColors[meal.category]} 
          size="sm"
          className="mb-1"
        >
          {meal.category}
        </Badge>
        <h4 className="font-bold text-on-surface truncate">{meal.name}</h4>
        <p className="text-xs text-on-surface-variant">
          {formatCalories(meal.calories)}
        </p>
      </div>
      
      {/* Selection indicator */}
      {selected && (
        <div className="w-6 h-6 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
          <span className="material-symbols-outlined text-white text-sm">check</span>
        </div>
      )}
    </div>
  );
}
