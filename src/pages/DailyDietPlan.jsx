import { useState, useCallback } from "react";
import { formatISO, startOfDay } from "date-fns";
import { useNavigate } from "react-router-dom";
import { PageContainer } from "@components/layout/PageContainer";
import { DateSelector } from "@components/meals/DateSelector";
import { MealCard } from "@components/meals/MealCard";
import { DailyProgress } from "@components/meals/DailyProgress";
import { LoadingSpinner, ErrorState } from "@components/ui/LoadingSpinner";
import { useDailyPlan } from "@hooks/useDailyPlan";

/**
 * Daily Diet Plan Page
 * Shows scrollable date selector, meal cards for the selected day,
 * and daily progress summary
 */
export function DailyDietPlan() {
  const navigate = useNavigate();
  const [selectedDate, setSelectedDate] = useState(new Date());

  // Format date for API
  const dateString = formatISO(startOfDay(selectedDate), {
    representation: "date",
  });

  // Fetch daily plan data
  const {
    data: dailyPlan,
    isLoading,
    error,
    refetch,
  } = useDailyPlan(dateString);

  const handleMealClick = useCallback(
    (mealId) => {
      navigate(`/meal/${mealId}`);
    },
    [navigate],
  );

  if (isLoading) {
    return (
      <PageContainer>
        <Header />
        <div className="flex justify-center py-20">
          <LoadingSpinner size="lg" />
        </div>
      </PageContainer>
    );
  }

  if (error) {
    return (
      <PageContainer>
        <Header />
        <ErrorState title="Couldn't load your plan" onRetry={refetch} />
      </PageContainer>
    );
  }

  const plan = dailyPlan || {
    meals: [],
    totalCalories: 0,
    targetCalories: 2000,
    percentageComplete: 0,
    totalMacros: { protein: 0, carbs: 0, fats: 0 },
  };

  return (
    <PageContainer className="pt-24">
      {/* Header */}
      <Header />

      {/* Editorial Headline */}
      <section className="px-6 mb-8">
        <p className="text-on-surface-variant font-bold tracking-widest text-[10px] uppercase mb-1">
          DAILY NUTRITION
        </p>
        <h2 className="text-[36px] font-extrabold font-headline leading-[1.1] tracking-tight text-on-surface">
          Your meals for the <span className="text-primary italic">day</span>
        </h2>
      </section>

      {/* Date Selector */}
      <div className="px-6">
        <DateSelector
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />
      </div>

      {/* Meal Cards */}
      <div className="px-6 space-y-6">
        {plan.meals.length === 0 ? (
          <EmptyState onAddMeal={() => navigate("/explore")} />
        ) : (
          plan.meals.map((meal) => (
            <MealCard
              key={meal.id}
              meal={meal}
              onClick={() => handleMealClick(meal.mealId)}
            />
          ))
        )}
      </div>

      {/* Daily Progress */}
      <div className="px-6 pb-8">
        <DailyProgress
          percentage={plan.percentageComplete}
          totalCalories={plan.totalCalories}
          targetCalories={plan.targetCalories}
          macros={plan.totalMacros}
        />
      </div>
    </PageContainer>
  );
}

function Header() {
  return (
    <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-6 py-4">
      <div className="flex items-center gap-3 active:scale-95 cursor-pointer transition-transform duration-200 flex-row">
        <span className="material-symbols-outlined text-primary text-2xl">
          calendar_today
        </span>
        <h1 className="font-headline font-bold text-lg text-primary">Today</h1>
      </div>
      <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary active:scale-95 cursor-pointer transition-transform duration-200">
        <img
          alt="User profile"
          className="w-full h-full object-cover"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuA7R1IukVenGt7cqx88Ih8SKRg9aMZMq4gmD-8RpJ71lXjyMDqLoQPJetmuDFkcYURkUMyTC_Ag2BhZWsoMdzir_7BwQTgpy2Ej8XlgWf4k6iKc02HMTlKFH4AVndJBVitT4rnx5XUluOPg05EYvoEWmR0AQuas8aKcWHYGNkSFE4afQz_DH-SEz7_iLOBMrkENCV0g0jZrdyNEqGEZ-YEfCPRzkOVZorHiWpHTJxE5nyeYfWhrXmlfDwItIM9nQYShUCDi8pl4Wt7q"
        />
      </div>
    </header>
  );
}

function EmptyState({ onAddMeal }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center bg-surface-container rounded-[2rem]">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-3xl text-on-surface-variant">
          restaurant
        </span>
      </div>
      <h3 className="text-lg font-bold text-on-surface mb-2">
        No meals planned
      </h3>
      <p className="text-sm text-on-surface-variant mb-6 max-w-xs">
        Start building your healthy day by adding meals to your plan.
      </p>
      <button
        onClick={onAddMeal}
        className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary-dim transition-colors"
      >
        Explore Meals
      </button>
    </div>
  );
}
