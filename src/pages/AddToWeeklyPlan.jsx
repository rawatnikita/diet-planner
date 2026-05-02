import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PageContainer, PageHeader } from '@components/layout/PageContainer';
import { Button } from '@components/ui/Button';
import { Icon } from '@components/ui/Icon';
import { Card } from '@components/ui/Card';
import { LoadingSpinner, ErrorState } from '@components/ui/LoadingSpinner';
import { DaySelector } from '@components/weekly-plan/DaySelector';
import { useMeal } from '@hooks/useMeals';
import { useAddMealToWeeklyPlan } from '@hooks/useWeeklyPlan';
import { cn } from '@utils/cn';
import { formatCalories, formatTime } from '@utils/formatters';

/**
 * Add to Weekly Plan Page
 * Allows users to select which days to add a meal to
 */
export function AddToWeeklyPlan() {
  const { mealId } = useParams();
  const navigate = useNavigate();
  const [selectedDays, setSelectedDays] = useState([]);
  
  // Fetch meal data
  const { data: meal, isLoading, error, refetch } = useMeal(mealId);
  
  // Add to weekly plan mutation
  const addMutation = useAddMealToWeeklyPlan();
  
  const handleToggleDay = (dayId) => {
    setSelectedDays(prev => 
      prev.includes(dayId)
        ? prev.filter(d => d !== dayId)
        : [...prev, dayId]
    );
  };
  
  const handleSave = async () => {
    if (selectedDays.length === 0) return;
    
    try {
      // Add meal to each selected day
      for (const day of selectedDays) {
        await addMutation.mutateAsync({ day, mealId });
      }
      navigate('/');
    } catch (err) {
      console.error('Failed to add to weekly plan:', err);
    }
  };
  
  if (isLoading) {
    return (
      <PageContainer withBottomNav={false}>
        <PageHeader title="Add to Weekly Plan" />
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </PageContainer>
    );
  }
  
  if (error || !meal) {
    return (
      <PageContainer withBottomNav={false}>
        <PageHeader title="Add to Weekly Plan" />
        <ErrorState
          title="Meal not found"
          onRetry={refetch}
        />
      </PageContainer>
    );
  }
  
  return (
    <PageContainer withBottomNav={false} className="pb-32">
      {/* Header */}
      <PageHeader 
        title="Add to Weekly Plan"
        action={
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 rounded-full bg-surface-container flex items-center justify-center text-on-surface hover:bg-surface-container-high transition-colors"
          >
            <Icon name="close" size="sm" />
          </button>
        }
      />
      
      {/* Meal Preview */}
      <div className="px-6 mb-8">
        <Card variant="elevated" className="overflow-hidden">
          <div className="relative h-48">
            <img
              src={meal.imageUrl}
              alt={meal.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            <div className="absolute bottom-4 left-4 right-4">
              <span className="inline-block bg-secondary-container text-on-secondary-container px-3 py-1 rounded-full text-xs font-bold uppercase mb-2">
                {meal.category}
              </span>
              <h2 className="text-2xl font-extrabold text-white">
                {meal.name}
              </h2>
            </div>
          </div>
          <div className="p-4 flex items-center gap-6">
            <div className="flex items-center gap-2">
              <Icon name="local_fire_department" size="sm" className="text-secondary" />
              <span className="text-sm font-bold">{formatCalories(meal.calories)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="schedule" size="sm" className="text-primary" />
              <span className="text-sm font-bold">
                {formatTime(meal.prepTime + meal.cookTime)}
              </span>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Day Selector */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-on-surface">Select Days</h3>
          <button
            onClick={() => setSelectedDays(['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'])}
            className="text-sm font-bold text-primary hover:text-primary-dim transition-colors"
          >
            Select All
          </button>
        </div>
        
        <DaySelector
          selectedDays={selectedDays}
          onToggleDay={handleToggleDay}
        />
        
        {selectedDays.length > 0 && (
          <p className="text-sm text-on-surface-variant text-center">
            Adding to {selectedDays.length} day{selectedDays.length !== 1 ? 's' : ''}
          </p>
        )}
      </div>
      
      {/* Save Button */}
      <div className="fixed bottom-6 left-6 right-6 z-50">
        <Button
          fullWidth
          size="lg"
          onClick={handleSave}
          disabled={selectedDays.length === 0 || addMutation.isPending}
        >
          {addMutation.isPending ? (
            <LoadingSpinner size="sm" className="border-white" />
          ) : (
            <>
              <Icon name="add" size="sm" className="mr-2" />
              Add to {selectedDays.length > 0 ? `${selectedDays.length} Days` : 'Weekly Plan'}
            </>
          )}
        </Button>
      </div>
    </PageContainer>
  );
}
