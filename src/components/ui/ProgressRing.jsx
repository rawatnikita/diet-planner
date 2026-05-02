import { cn } from '@utils/cn';

/**
 * Progress "Halo" component
 * Large, thin-stroke circular gauge in primary with secondary glow for active portion
 * 
 * @param {Object} props
 * @param {number} props.percentage - Progress percentage (0-100)
 * @param {number} [props.size=160] - Diameter in pixels
 * @param {number} [props.strokeWidth=12] - Stroke width
 * @param {string} [props.label] - Optional center label
 * @param {string} [props.sublabel] - Optional center sublabel
 * @param {string} [props.className] - Additional classes
 */
export function ProgressRing({
  percentage,
  size = 160,
  strokeWidth = 12,
  label,
  sublabel,
  className,
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;
  
  return (
    <div 
      className={cn('relative flex items-center justify-center', className)}
      style={{ width: size, height: size }}
    >
      <svg
        className="w-full h-full -rotate-90"
        viewBox={`0 0 ${size} ${size}`}
      >
        {/* Background circle */}
        <circle
          className="text-surface-container-high"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
        />
        {/* Progress circle */}
        <circle
          className="text-primary transition-all duration-700 ease-out"
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{
            filter: 'drop-shadow(0 0 6px rgba(3, 101, 115, 0.4))',
          }}
        />
      </svg>
      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        {label && (
          <span className="text-3xl font-extrabold text-on-surface">{label}</span>
        )}
        {sublabel && (
          <span className="text-[9px] font-bold uppercase tracking-widest text-on-surface-variant mt-1">
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}
