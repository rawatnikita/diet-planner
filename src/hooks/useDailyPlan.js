import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  fetchDailyPlan, 
  addMealToDailyPlan, 
  removeMealFromDailyPlan 
} from '@services/api';

const DAILY_PLAN_KEYS = {
  all: ['daily-plans'],
  lists: () => [...DAILY_PLAN_KEYS.all, 'list'],
  list: (date) => [...DAILY_PLAN_KEYS.lists(), date],
  details: () => [...DAILY_PLAN_KEYS.all, 'detail'],
  detail: (date) => [...DAILY_PLAN_KEYS.details(), date],
};

/**
 * Hook to fetch daily plan for a specific date
 * @param {string} date - ISO date string (YYYY-MM-DD)
 * @param {Object} options - React Query options
 */
export function useDailyPlan(date, options = {}) {
  return useQuery({
    queryKey: DAILY_PLAN_KEYS.detail(date),
    queryFn: () => fetchDailyPlan(date),
    enabled: !!date,
    staleTime: 2 * 60 * 1000, // 2 minutes
    ...options,
  });
}

/**
 * Hook to add a meal to daily plan
 * Automatically invalidates and refetches the daily plan
 */
export function useAddMealToDailyPlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ date, mealId, category }) => 
      addMealToDailyPlan(date, mealId, category),
    onSuccess: (_, variables) => {
      // Invalidate and refetch the daily plan for this date
      queryClient.invalidateQueries({
        queryKey: DAILY_PLAN_KEYS.detail(variables.date),
      });
    },
  });
}

/**
 * Hook to remove a meal from daily plan
 * Automatically invalidates and refetches the daily plan
 */
export function useRemoveMealFromDailyPlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ date, dailyMealId }) => 
      removeMealFromDailyPlan(date, dailyMealId),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: DAILY_PLAN_KEYS.detail(variables.date),
      });
    },
  });
}
