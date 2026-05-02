import { ProgressRing } from "@components/ui/ProgressRing";
import { cn } from "@utils/cn";

/**
 * Daily progress section with circular gauge and macro breakdown
 *
 * @param {Object} props
 * @param {number} props.percentage - Completion percentage
 * @param {number} props.totalCalories - Calories consumed
 * @param {number} props.targetCalories - Daily calorie target
 * @param {Object} props.macros - Macro nutrients
 * @param {number} props.macros.protein - Protein in grams
 * @param {number} props.macros.carbs - Carbs in grams
 */
export function DailyProgress({
  percentage,
  totalCalories,
  targetCalories,
  macros,
}) {
  return (
    <section className="mt-12 bg-surface-container-low rounded-[3rem] p-10 flex flex-col items-center text-center">
      {/* Progress Halo */}
      <div className="relative w-40 h-40 flex items-center justify-center mb-8">
        <svg className="w-full h-full -rotate-90">
          <circle
            className="text-surface-container-high"
            cx="80"
            cy="80"
            fill="transparent"
            r="74"
            stroke="currentColor"
            strokeWidth="12"
          />
          <circle
            className="text-primary"
            cx="80"
            cy="80"
            fill="transparent"
            r="74"
            stroke="currentColor"
            strokeDasharray="464.9"
            strokeDashoffset={464.9 - (464.9 * percentage) / 100}
            strokeLinecap="round"
            strokeWidth="12"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-3xl font-extrabold text-on-surface">
            {percentage}%
          </span>
          <span className="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant">
            Daily Goal
          </span>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-4">
        <h4 className="text-2xl font-extrabold">
          {percentage >= 100
            ? "Goal reached!"
            : percentage >= 75
              ? "Almost there!"
              : "Keep going!"}
        </h4>
        <p className="text-on-surface-variant leading-relaxed text-sm">
          You've consumed {totalCalories.toLocaleString()} of your{" "}
          {targetCalories.toLocaleString()} calorie target.
          {percentage < 100 &&
            " One healthy meal to go to complete your streak."}
        </p>

        {/* Macro Legend */}
        <div className="pt-4 flex justify-center gap-6">
          <MacroIndicator
            color="bg-secondary"
            label="Protein"
            value={`${macros.protein}g`}
          />
          <MacroIndicator
            color="bg-primary-fixed-dim"
            label="Carbs"
            value={`${macros.carbs}g`}
          />
        </div>
      </div>
    </section>
  );
}

function MacroIndicator({ color, label, value }) {
  return (
    <div className="flex items-center gap-2">
      <div className={cn("w-2.5 h-2.5 rounded-full", color)} />
      <span className="text-xs font-bold text-on-surface">
        {label} ({value})
      </span>
    </div>
  );
}
