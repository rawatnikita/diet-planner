import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { 
  fetchWeeklyPlan, 
  updateWeeklyPlanDay, 
  addMealToWeeklyPlan 
} from '@services/api';

const WEEKLY_PLAN_KEYS = {
  all: ['weekly-plans'],
  current: () => [...WEEKLY_PLAN_KEYS.all, 'current'],
};

/**
 * Hook to fetch the current weekly plan
 * @param {Object} options - React Query options
 */
export function useWeeklyPlan(options = {}) {
  return useQuery({
    queryKey: WEEKLY_PLAN_KEYS.current(),
    queryFn: fetchWeeklyPlan,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}

/**
 * Hook to update weekly plan for a specific day
 */
export function useUpdateWeeklyPlanDay() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ day, mealIds }) => updateWeeklyPlanDay(day, mealIds),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: WEEKLY_PLAN_KEYS.current(),
      });
    },
  });
}

/**
 * Hook to add a meal to weekly plan for a specific day
 */
export function useAddMealToWeeklyPlan() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ day, mealId }) => addMealToWeeklyPlan(day, mealId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: WEEKLY_PLAN_KEYS.current(),
      });
    },
  });
}
