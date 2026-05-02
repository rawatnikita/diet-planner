import { cn } from "@utils/cn";
import { formatCalories, formatTime } from "@utils/formatters";

/**
 * Large meal card with hero imagery
 * Based on design system: xl corner radius, gradient overlay, breaking containment
 *
 * @param {Object} props
 * @param {import('../../types').DailyMeal} props.meal - Meal data
 * @param {Function} props.onClick - Click handler
 * @param {string} [props.className] - Additional classes
 */
export function MealCard({ meal, onClick, className }) {
  const categoryColors = {
    breakfast: "bg-secondary-container text-on-secondary-container",
    lunch: "bg-primary text-white",
    dinner: "bg-[#20373B] text-white",
    snack: "bg-tertiary-container text-on-tertiary-container",
  };

  return (
    <div
      onClick={onClick}
      className={cn(
        "relative group block overflow-hidden rounded-[3rem] aspect-[4/5] bg-surface-container-highest shadow-ambient cursor-pointer",
        className,
      )}
    >
      {/* Hero Image */}
      <img
        src={meal.imageUrl}
        alt={meal.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        loading="lazy"
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Category Badge */}
      <div className="absolute top-8 left-8">
        <span
          className={cn(
            "px-4 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase",
            categoryColors[meal.category] || categoryColors.snack,
          )}
        >
          {meal.category}
        </span>
      </div>

      {/* Content */}
      <div className="absolute bottom-10 left-8 right-8">
        <h3
          className="text-3xl font-extrabold font-headline mb-1.5"
          style={{ color: "#FFC64F" }}
        >
          {meal.name}
        </h3>
        <p
          className="text-sm font-medium"
          style={{ color: "#FFC64F", opacity: 0.9 }}
        >
          {formatCalories(meal.calories)} • {formatTime(meal.prepTime)}
        </p>
      </div>
    </div>
  );
}
