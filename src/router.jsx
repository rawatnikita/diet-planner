import { createBrowserRouter } from 'react-router-dom';
import { AppShell } from '@components/layout/AppShell';
import { DailyDietPlan } from '@pages/DailyDietPlan';
import { MealDetail } from '@pages/MealDetail';
import { AddToWeeklyPlan } from '@pages/AddToWeeklyPlan';

/**
 * React Router configuration
 * 
 * Routes:
 * - /              -> DailyDietPlan (home)
 * - /explore       -> Explore (placeholder)
 * - /stats         -> Stats (placeholder)
 * - /profile       -> Profile (placeholder)
 * - /meal/:mealId  -> MealDetail
 * - /add-to-plan/:mealId -> AddToWeeklyPlan
 */
export const router = createBrowserRouter([
  {
    element: <AppShell />,
    children: [
      {
        path: '/',
        element: <DailyDietPlan />,
      },
      {
        path: '/explore',
        element: <ExplorePlaceholder />,
      },
      {
        path: '/stats',
        element: <StatsPlaceholder />,
      },
      {
        path: '/profile',
        element: <ProfilePlaceholder />,
      },
    ],
  },
  {
    path: '/meal/:mealId',
    element: <MealDetail variant="reel" />,
  },
  {
    path: '/meal/:mealId/compact',
    element: <MealDetail variant="default" />,
  },
  {
    path: '/add-to-plan/:mealId',
    element: <AddToWeeklyPlan />,
  },
]);

// Placeholder components for unimplemented pages
function ExplorePlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface px-6">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-3xl text-on-surface-variant">search</span>
      </div>
      <h2 className="text-xl font-bold text-on-surface mb-2">Explore</h2>
      <p className="text-sm text-on-surface-variant text-center max-w-xs">
        Discover new healthy meals and recipes tailored to your preferences.
      </p>
    </div>
  );
}

function StatsPlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface px-6">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-3xl text-on-surface-variant">insights</span>
      </div>
      <h2 className="text-xl font-bold text-on-surface mb-2">Stats</h2>
      <p className="text-sm text-on-surface-variant text-center max-w-xs">
        Track your nutrition goals and see your progress over time.
      </p>
    </div>
  );
}

function ProfilePlaceholder() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-surface px-6">
      <div className="w-16 h-16 rounded-full bg-surface-container-high flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-3xl text-on-surface-variant">person</span>
      </div>
      <h2 className="text-xl font-bold text-on-surface mb-2">Profile</h2>
      <p className="text-sm text-on-surface-variant text-center max-w-xs">
        Manage your account settings and preferences.
      </p>
    </div>
  );
}
