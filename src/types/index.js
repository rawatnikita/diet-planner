/**
 * @typedef {Object} MacroNutrients
 * @property {number} protein - Protein in grams
 * @property {number} carbs - Carbohydrates in grams
 * @property {number} fats - Fats in grams
 * @property {number} [fiber] - Fiber in grams
 */

/**
 * @typedef {Object} Ingredient
 * @property {string} id - Unique identifier
 * @property {string} name - Ingredient name
 * @property {string} amount - Amount/quantity
 * @property {string} [icon] - Material icon name
 */

/**
 * @typedef {Object} InstructionStep
 * @property {number} step - Step number
 * @property {string} title - Step title
 * @property {string} description - Detailed instructions
 */

/**
 * @typedef {Object} Meal
 * @property {string} id - Unique identifier
 * @property {string} name - Meal name
 * @property {string} category - Meal category (breakfast, lunch, dinner, snack)
 * @property {string} imageUrl - Hero image URL
 * @property {number} calories - Total calories
 * @property {number} prepTime - Preparation time in minutes
 * @property {number} cookTime - Cooking time in minutes
 * @property {string} difficulty - Difficulty level (Easy, Medium, Hard)
 * @property {MacroNutrients} macros - Macro nutrients
 * @property {string} description - Meal description
 * @property {Ingredient[]} ingredients - List of ingredients
 * @property {InstructionStep[]} instructions - Cooking instructions
 * @property {string} [chefName] - Chef/creator name
 * @property {string} [chefAvatarUrl] - Chef avatar URL
 * @property {number} [likes] - Number of likes
 * @property {number} [comments] - Number of comments
 */

/**
 * @typedef {Object} DailyMeal
 * @property {string} id - Unique identifier
 * @property {string} mealId - Reference to meal
 * @property {string} category - Meal category
 * @property {string} name - Meal name
 * @property {string} imageUrl - Meal image URL
 * @property {number} calories - Calories for this meal
 * @property {number} prepTime - Preparation time
 */

/**
 * @typedef {Object} DailyPlan
 * @property {string} date - ISO date string
 * @property {DailyMeal[]} meals - List of meals for the day
 * @property {number} totalCalories - Total calories consumed
 * @property {number} targetCalories - Daily calorie target
 * @property {number} percentageComplete - Percentage of daily goal completed
 * @property {MacroNutrients} totalMacros - Total macros consumed
 */

/**
 * @typedef {Object} WeekDay
 * @property {string} date - ISO date string
 * @property {string} dayLabel - Short day label (MON, TUE, etc.)
 * @property {number} dayNumber - Day of month
 * @property {boolean} isToday - Whether this is today
 * @property {boolean} isSelected - Whether this day is selected
 */

/**
 * @typedef {'breakfast' | 'lunch' | 'dinner' | 'snack'} MealCategory
 */

/**
 * @typedef {'journal' | 'explore' | 'stats' | 'profile'} NavTab
 */

export const MealCategories = {
  BREAKFAST: 'breakfast',
  LUNCH: 'lunch',
  DINNER: 'dinner',
  SNACK: 'snack',
};

export const NavTabs = {
  JOURNAL: 'journal',
  EXPLORE: 'explore',
  STATS: 'stats',
  PROFILE: 'profile',
};
