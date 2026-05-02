import { cn } from '@utils/cn';
import { Icon } from '@components/ui/Icon';

/**
 * Ingredients list component
 * @param {Object} props
 * @param {import('../../types').Ingredient[]} props.ingredients - List of ingredients
 * @param {string} [props.className] - Additional classes
 * @param {string} [props.variant='default'] - Style variant
 */
export function IngredientsList({ ingredients, className, variant = 'default' }) {
  const isCompact = variant === 'compact';
  
  if (isCompact) {
    return (
      <div className={cn('space-y-4', className)}>
        <h3 className="text-2xl font-bold text-on-background px-2">Ingredients</h3>
        <div className="bg-surface-container-low rounded-lg p-6 space-y-4">
          {ingredients.map((ingredient) => (
            <div key={ingredient.id} className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                <Icon 
                  name={ingredient.icon || 'nutrition'} 
                  className="text-primary"
                />
              </div>
              <div className="flex-1">
                <p className="font-bold">{ingredient.name}</p>
                <p className="text-sm text-on-surface-variant">{ingredient.amount}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  
  return (
    <div className={cn('space-y-4', className)}>
      <h3 className="text-2xl font-bold text-on-background px-2">Ingredients</h3>
      <div className="bg-surface-container-lowest rounded-lg p-8 shadow-sm">
        <div className="flex items-center justify-between mb-8">
          <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold">
            {ingredients.length} Items
          </span>
        </div>
        <ul className="space-y-4">
          {ingredients.map((ingredient, index) => (
            <li 
              key={ingredient.id}
              className={cn(
                'flex items-center justify-between pb-4',
                index < ingredients.length - 1 && 'border-b border-surface-container/50'
              )}
            >
              <span className="text-on-surface-variant font-medium">{ingredient.name}</span>
              <span className="text-on-background font-bold">{ingredient.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
