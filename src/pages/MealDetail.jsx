import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { formatISO, startOfDay } from 'date-fns';
import { PageContainer } from '@components/layout/PageContainer';
import { Button } from '@components/ui/Button';
import { Card } from '@components/ui/Card';
import { Icon } from '@components/ui/Icon';
import { LoadingSpinner, ErrorState } from '@components/ui/LoadingSpinner';
import { HeroSection, CompactHero } from '@components/meals/HeroSection';
import { MacroGrid } from '@components/meals/MacroGrid';
import { IngredientsList } from '@components/meals/IngredientsList';
import { InstructionsList } from '@components/meals/InstructionsList';
import { useMeal } from '@hooks/useMeals';
import { useAddMealToDailyPlan } from '@hooks/useDailyPlan';
import { cn } from '@utils/cn';
import { formatTime, formatCalories } from '@utils/formatters';

/**
 * Meal Detail Page
 * Shows full meal information with hero image, macros, ingredients, and instructions
 * Two layout variants: 'reel' (Instagram-style) and 'default' (compact)
 */
export function MealDetail({ variant = 'reel' }) {
  const { mealId } = useParams();
  const navigate = useNavigate();
  const [descriptionExpanded, setDescriptionExpanded] = useState(false);
  
  // Fetch meal data
  const { data: meal, isLoading, error, refetch } = useMeal(mealId);
  
  // Add to plan mutation
  const addMutation = useAddMealToDailyPlan();
  
  const handleAddToPlan = async () => {
    const today = formatISO(startOfDay(new Date()), { representation: 'date' });
    try {
      await addMutation.mutateAsync({
        date: today,
        mealId: meal.id,
        category: meal.category,
      });
      navigate('/');
    } catch (err) {
      console.error('Failed to add meal:', err);
    }
  };
  
  if (isLoading) {
    return (
      <PageContainer withBottomNav={false}>
        <div className="flex justify-center items-center min-h-screen">
          <LoadingSpinner size="lg" />
        </div>
      </PageContainer>
    );
  }
  
  if (error || !meal) {
    return (
      <PageContainer withBottomNav={false}>
        <ErrorState
          title="Meal not found"
          message="We couldn't find this meal. It may have been removed."
          onRetry={refetch}
        />
      </PageContainer>
    );
  }
  
  const dailyGoalPercentage = Math.round((meal.calories / 2000) * 100);
  
  if (variant === 'reel') {
    return (
      <PageContainer withBottomNav={false} className="pb-24">
        {/* Hero Section */}
        <HeroSection 
          meal={meal} 
          onBack={() => navigate(-1)} 
        />
        
        {/* Content */}
        <div className="px-6 py-8 space-y-8">
          {/* Title */}
          <section className="space-y-2">
            <span className="text-[#775600] font-extrabold tracking-widest text-xs uppercase">
              {meal.category} Classic
            </span>
            <h2 className="text-4xl font-extrabold text-on-surface leading-tight">
              {meal.name}
            </h2>
          </section>
          
          {/* Macros */}
          <MacroGrid 
            macros={meal.macros}
            calories={meal.calories}
            dailyGoalPercentage={dailyGoalPercentage}
          />
          
          {/* Description Accordion */}
          <DescriptionAccordion 
            meal={meal}
            expanded={descriptionExpanded}
            onToggle={() => setDescriptionExpanded(!descriptionExpanded)}
          />
          
          {/* Ingredients */}
          <IngredientsList ingredients={meal.ingredients} />
          
          {/* Instructions */}
          <InstructionsList instructions={meal.instructions} />
        </div>
        
        {/* Floating Action Button */}
        <div className="fixed bottom-6 left-6 right-6 z-50">
          <Button 
            fullWidth 
            size="lg"
            onClick={handleAddToPlan}
            disabled={addMutation.isPending}
          >
            {addMutation.isPending ? (
              <LoadingSpinner size="sm" className="border-white" />
            ) : (
              <>
                <Icon name="add" size="sm" className="mr-2" />
                Add to Today's Plan
              </>
            )}
          </Button>
        </div>
      </PageContainer>
    );
  }
  
  // Default/Compact variant
  return (
    <PageContainer withBottomNav={false} className="pb-24">
      {/* Compact Hero */}
      <CompactHero 
        meal={meal} 
        onBack={() => navigate(-1)} 
      />
      
      {/* Content */}
      <div className="px-6 py-8 space-y-8 -mt-8 relative z-10">
        {/* Stats Grid */}
        <div className="grid grid-cols-4 gap-3">
          <MacroGrid 
            macros={meal.macros}
            calories={meal.calories}
            dailyGoalPercentage={dailyGoalPercentage}
            variant="compact"
          />
        </div>
        
        {/* Description Accordion */}
        <Card variant="default" className="overflow-hidden">
          <details className="group">
            <summary className="flex items-center justify-between p-4 cursor-pointer hover:bg-surface-container transition-colors">
              <span className="font-bold text-on-surface">Description</span>
              <Icon 
                name="expand_more" 
                className="expand-icon transition-transform duration-300 text-primary group-open:rotate-180" 
              />
            </summary>
            <div className="px-4 pb-4">
              <p className="text-on-surface-variant leading-relaxed text-base mb-6">
                {meal.description}
              </p>
              <TimeStats 
                prepTime={meal.prepTime}
                cookTime={meal.cookTime}
                difficulty={meal.difficulty}
              />
            </div>
          </details>
        </Card>
        
        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Ingredients Card */}
          <div className="lg:col-span-1 bg-surface-container-lowest rounded-lg p-8 shadow-sm">
            <IngredientsList 
              ingredients={meal.ingredients}
              variant="bento"
            />
          </div>
          
          {/* Steps Card */}
          <div className="md:col-span-2 bg-surface-container-high rounded-lg p-8 shadow-sm">
            <InstructionsList 
              instructions={meal.instructions}
              variant="bento"
            />
          </div>
        </div>
      </div>
      
      {/* Floating Action Button */}
      <div className="fixed bottom-6 left-6 right-6 z-50">
        <Button 
          fullWidth 
          size="lg"
          onClick={handleAddToPlan}
          disabled={addMutation.isPending}
        >
          {addMutation.isPending ? (
            <LoadingSpinner size="sm" className="border-white" />
          ) : (
            <>
              <Icon name="add" size="sm" className="mr-2" />
              Add to Today's Plan
            </>
          )}
        </Button>
      </div>
    </PageContainer>
  );
}

function DescriptionAccordion({ meal, expanded, onToggle }) {
  return (
    <section className="bg-surface-container-highest rounded-lg overflow-hidden transition-all duration-300">
      <button 
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 group"
      >
        <span className="text-lg font-bold text-on-surface">About this meal</span>
        <Icon 
          name="expand_more" 
          className={cn(
            'text-primary transition-transform duration-300',
            expanded && 'rotate-180'
          )}
        />
      </button>
      <div className={cn(
        'px-6 text-on-surface-variant leading-relaxed transition-all duration-300',
        expanded ? 'pb-6' : 'h-0 overflow-hidden'
      )}>
        {meal.description}
      </div>
    </section>
  );
}

function TimeStats({ prepTime, cookTime, difficulty }) {
  return (
    <div className="flex items-center justify-between py-4 px-6 bg-surface-container/50 rounded-lg">
      <div className="flex flex-col">
        <span className="text-[10px] text-on-surface-variant font-medium uppercase">Prep Time</span>
        <span className="font-bold text-primary">{formatTime(prepTime)}</span>
      </div>
      <div className="w-px h-8 bg-outline-variant/20" />
      <div className="flex flex-col">
        <span className="text-[10px] text-on-surface-variant font-medium uppercase">Cooking</span>
        <span className="font-bold text-primary">{formatTime(cookTime)}</span>
      </div>
      <div className="w-px h-8 bg-outline-variant/20" />
      <div className="flex flex-col">
        <span className="text-[10px] text-on-surface-variant font-medium uppercase">Difficulty</span>
        <span className="font-bold text-primary">{difficulty}</span>
      </div>
    </div>
  );
}
