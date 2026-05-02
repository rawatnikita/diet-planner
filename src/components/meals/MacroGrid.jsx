import { cn } from '@utils/cn';
import { formatGrams } from '@utils/formatters';

/**
 * Macro nutrients grid display
 * Shows Protein, Fats, Carbs, and Daily Goal in a 2x2 or 4-column grid
 * 
 * @param {Object} props
 * @param {Object} props.macros - Macro nutrients
 * @param {number} props.macros.protein - Protein in grams
 * @param {number} props.macros.fats - Fats in grams
 * @param {number} props.macros.carbs - Carbs in grams
 * @param {number} props.calories - Total calories
 * @param {number} props.dailyGoalPercentage - Percentage of daily goal
 * @param {string} [props.variant='default'] - Layout variant
 */
export function MacroGrid({ 
  macros, 
  calories, 
  dailyGoalPercentage,
  variant = 'default' 
}) {
  const isCompact = variant === 'compact';
  
  return (
    <div className={cn(
      'grid gap-4',
      isCompact ? 'grid-cols-2' : 'grid-cols-2 md:grid-cols-4'
    )}>
      {/* Protein */}
      <MacroCard
        label="Protein"
        value={macros.protein}
        color="primary"
        unit="g"
        isCompact={isCompact}
      />
      
      {/* Fats */}
      <MacroCard
        label="Fats"
        value={macros.fats}
        color="secondary"
        unit="g"
        isCompact={isCompact}
      />
      
      {/* Carbs */}
      <MacroCard
        label="Carbs"
        value={macros.carbs}
        color="tertiary"
        unit="g"
        isCompact={isCompact}
      />
      
      {/* Daily Goal */}
      <MacroCard
        label="Daily Goal"
        value={dailyGoalPercentage}
        suffix="%"
        isPrimary
        calories={calories}
        isCompact={isCompact}
      />
    </div>
  );
}

function MacroCard({ label, value, unit = '', suffix = '', color, isPrimary, calories, isCompact }) {
  const colorStyles = {
    primary: 'border-b-4 border-primary/20',
    secondary: 'border-b-4 border-secondary/20',
    tertiary: 'border-b-4 border-tertiary/20',
  };
  
  const valueColors = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    tertiary: 'text-tertiary',
  };
  
  if (isCompact) {
    return (
      <div className={cn(
        'bg-surface-container-highest rounded-lg p-4 text-center',
        isPrimary && 'bg-secondary-container/30 border border-secondary/10'
      )}>
        <span className="text-on-surface-variant text-xs block mb-1">{label}</span>
        <span className={cn(
          'text-xl font-black',
          isPrimary ? 'text-secondary' : valueColors[color]
        )}>
          {value}{suffix || unit}
        </span>
      </div>
    );
  }
  
  return (
    <div className={cn(
      'bg-surface-container-low p-5 rounded-lg',
      isPrimary 
        ? 'bg-primary shadow-lg shadow-primary/20' 
        : colorStyles[color]
    )}>
      <span className={cn(
        'text-xs font-bold uppercase tracking-wider block mb-1',
        isPrimary ? 'text-on-primary/70' : 'text-on-surface-variant'
      )}>
        {label}
      </span>
      <div className="flex items-baseline gap-1">
        <span className={cn(
          'text-2xl font-extrabold',
          isPrimary ? 'text-on-primary' : valueColors[color]
        )}>
          {value}
        </span>
        {unit && (
          <span className={cn(
            'text-sm font-semibold',
            isPrimary ? 'text-on-primary/80' : `${valueColors[color]}/60`
          )}>
            {unit}
          </span>
        )}
      </div>
      {isPrimary && calories && (
        <span className="text-sm text-on-primary/80">{calories} kcal</span>
      )}
    </div>
  );
}
