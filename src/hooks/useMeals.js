import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchMeal, fetchMeals } from '@services/api';

const MEAL_KEYS = {
  all: ['meals'],
  lists: () => [...MEAL_KEYS.all, 'list'],
  list: (filters) => [...MEAL_KEYS.lists(), filters],
  details: () => [...MEAL_KEYS.all, 'detail'],
  detail: (id) => [...MEAL_KEYS.details(), id],
};

/**
 * Hook to fetch a single meal by ID
 * @param {string} mealId - Meal identifier
 * @param {Object} options - React Query options
 */
export function useMeal(mealId, options = {}) {
  return useQuery({
    queryKey: MEAL_KEYS.detail(mealId),
    queryFn: () => fetchMeal(mealId),
    enabled: !!mealId,
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}

/**
 * Hook to fetch all meals with optional filtering
 * @param {Object} filters - Filter options
 * @param {string} [filters.category] - Filter by meal category
 * @param {Object} options - React Query options
 */
export function useMeals(filters = {}, options = {}) {
  return useQuery({
    queryKey: MEAL_KEYS.list(filters),
    queryFn: () => fetchMeals(filters),
    staleTime: 5 * 60 * 1000, // 5 minutes
    ...options,
  });
}
