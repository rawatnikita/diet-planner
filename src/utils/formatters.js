/**
 * Format a number with locale-specific formatting
 * @param {number} num - Number to format
 * @returns {string} Formatted number
 */
export function formatNumber(num) {
  return new Intl.NumberFormat('en-US').format(num);
}

/**
 * Format calories for display
 * @param {number} calories - Calorie count
 * @returns {string} Formatted calories
 */
export function formatCalories(calories) {
  return `${formatNumber(calories)} kcal`;
}

/**
 * Format macros for display
 * @param {number} value - Macro value in grams
 * @returns {string} Formatted with g suffix
 */
export function formatGrams(value) {
  return `${value}g`;
}

/**
 * Format time duration
 * @param {number} minutes - Duration in minutes
 * @returns {string} Formatted time
 */
export function formatTime(minutes) {
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (remainingMinutes === 0) {
    return `${hours} hr`;
  }
  return `${hours} hr ${remainingMinutes} min`;
}

/**
 * Format day label (MON, TUE, etc.)
 * @param {Date} date - Date object
 * @returns {string} Short day label
 */
export function formatDayLabel(date) {
  return date.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
}

/**
 * Format date number
 * @param {Date} date - Date object
 * @returns {number} Day of month
 */
export function formatDayNumber(date) {
  return date.getDate();
}
