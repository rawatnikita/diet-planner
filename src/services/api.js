/**
 * API Service Layer
 * 
 * This module provides a clean interface for all backend API calls.
 * Currently uses mock data for development - replace with actual fetch calls
 * when the backend is ready.
 * 
 * API CONTRACT (for backend team):
 * 
 * GET  /api/meals/:id          - Get single meal details
 * GET  /api/meals              - Get all meals (optional: ?category=breakfast)
 * GET  /api/daily-plans/:date  - Get daily plan for date (YYYY-MM-DD)
 * POST /api/daily-plans/:date  - Add meal to daily plan
 * PUT  /api/daily-plans/:date  - Update daily plan
 * GET  /api/weekly-plan        - Get current week's plan
 * POST /api/weekly-plan        - Update weekly plan
 */

import { mockMeals, mockDailyPlans, weeklyPlanTemplate } from './mockData';

// Simulate network delay
const DELAY_MS = 800;

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

/**
 * Fetch a single meal by ID
 * @param {string} mealId - Meal identifier
 * @returns {Promise<import('../types').Meal>} Meal data
 */
export async function fetchMeal(mealId) {
  await delay(DELAY_MS);
  
  const meal = mockMeals[mealId];
  if (!meal) {
    throw new Error(`Meal not found: ${mealId}`);
  }
  return meal;
}

/**
 * Fetch all meals
 * @param {Object} filters - Optional filters
 * @param {string} [filters.category] - Filter by category
 * @returns {Promise<import('../types').Meal[]>} Array of meals
 */
export async function fetchMeals(filters = {}) {
  await delay(DELAY_MS);
  
  let meals = Object.values(mockMeals);
  
  if (filters.category) {
    meals = meals.filter(m => m.category === filters.category);
  }
  
  return meals;
}

/**
 * Fetch daily plan for a specific date
 * @param {string} date - ISO date string (YYYY-MM-DD)
 * @returns {Promise<import('../types').DailyPlan>} Daily plan data
 */
export async function fetchDailyPlan(date) {
  await delay(DELAY_MS);
  
  const plan = mockDailyPlans[date];
  if (!plan) {
    // Return empty plan for dates without data
    return {
      date,
      meals: [],
      totalCalories: 0,
      targetCalories: 2000,
      percentageComplete: 0,
      totalMacros: {
        protein: 0,
        carbs: 0,
        fats: 0,
        fiber: 0,
      },
    };
  }
  return plan;
}

/**
 * Add a meal to a daily plan
 * @param {string} date - ISO date string
 * @param {string} mealId - Meal to add
 * @param {string} category - Meal category
 * @returns {Promise<import('../types').DailyPlan>} Updated daily plan
 */
export async function addMealToDailyPlan(date, mealId, category) {
  await delay(DELAY_MS);
  
  const meal = mockMeals[mealId];
  if (!meal) {
    throw new Error(`Meal not found: ${mealId}`);
  }
  
  const dailyMeal = {
    id: `dm-${Date.now()}`,
    mealId: meal.id,
    category,
    name: meal.name,
    imageUrl: meal.imageUrl,
    calories: meal.calories,
    prepTime: meal.prepTime + meal.cookTime,
  };
  
  // Update mock data (in real app, this would be server-side)
  if (!mockDailyPlans[date]) {
    mockDailyPlans[date] = {
      date,
      meals: [],
      totalCalories: 0,
      targetCalories: 2000,
      percentageComplete: 0,
      totalMacros: { protein: 0, carbs: 0, fats: 0, fiber: 0 },
    };
  }
  
  mockDailyPlans[date].meals.push(dailyMeal);
  mockDailyPlans[date].totalCalories += meal.calories;
  mockDailyPlans[date].totalMacros.protein += meal.macros.protein;
  mockDailyPlans[date].totalMacros.carbs += meal.macros.carbs;
  mockDailyPlans[date].totalMacros.fats += meal.macros.fats;
  mockDailyPlans[date].percentageComplete = Math.round(
    (mockDailyPlans[date].totalCalories / mockDailyPlans[date].targetCalories) * 100
  );
  
  return mockDailyPlans[date];
}

/**
 * Remove a meal from daily plan
 * @param {string} date - ISO date string
 * @param {string} dailyMealId - Daily meal ID to remove
 * @returns {Promise<import('../types').DailyPlan>} Updated daily plan
 */
export async function removeMealFromDailyPlan(date, dailyMealId) {
  await delay(DELAY_MS);
  
  const plan = mockDailyPlans[date];
  if (!plan) {
    throw new Error(`No plan found for date: ${date}`);
  }
  
  const mealIndex = plan.meals.findIndex(m => m.id === dailyMealId);
  if (mealIndex === -1) {
    throw new Error(`Meal not found in plan: ${dailyMealId}`);
  }
  
  const removedMeal = plan.meals[mealIndex];
  const fullMeal = mockMeals[removedMeal.mealId];
  
  plan.meals.splice(mealIndex, 1);
  plan.totalCalories -= fullMeal.calories;
  plan.totalMacros.protein -= fullMeal.macros.protein;
  plan.totalMacros.carbs -= fullMeal.macros.carbs;
  plan.totalMacros.fats -= fullMeal.macros.fats;
  plan.percentageComplete = Math.round(
    (plan.totalCalories / plan.targetCalories) * 100
  );
  
  return plan;
}

/**
 * Fetch weekly plan
 * @returns {Promise<Object>} Weekly plan with days as keys
 */
export async function fetchWeeklyPlan() {
  await delay(DELAY_MS);
  return weeklyPlanTemplate;
}

/**
 * Update weekly plan for a specific day
 * @param {string} day - Day of week (monday, tuesday, etc.)
 * @param {string[]} mealIds - Array of meal IDs
 * @returns {Promise<Object>} Updated weekly plan
 */
export async function updateWeeklyPlanDay(day, mealIds) {
  await delay(DELAY_MS);
  
  weeklyPlanTemplate[day] = mealIds;
  return weeklyPlanTemplate;
}

/**
 * Add a meal to weekly plan for a specific day
 * @param {string} day - Day of week
 * @param {string} mealId - Meal to add
 * @returns {Promise<Object>} Updated weekly plan
 */
export async function addMealToWeeklyPlan(day, mealId) {
  await delay(DELAY_MS);
  
  if (!weeklyPlanTemplate[day]) {
    weeklyPlanTemplate[day] = [];
  }
  
  if (!weeklyPlanTemplate[day].includes(mealId)) {
    weeklyPlanTemplate[day].push(mealId);
  }
  
  return weeklyPlanTemplate;
}
