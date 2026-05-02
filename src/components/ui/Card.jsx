import { cn } from '@utils/cn';

/**
 * Card component following the "No-Line" rule
 * Uses tonal shifts and negative space instead of borders
 */
const variants = {
  default: 'bg-surface-container rounded-2xl',
  elevated: 'bg-surface-container-highest shadow-ambient rounded-[3rem]',
  low: 'bg-surface-container-low rounded-3xl',
  high: 'bg-surface-container-high rounded-2xl',
  glass: 'bg-surface/90 backdrop-blur-glass rounded-3xl shadow-glass',
};

/**
 * Card Component
 * @param {Object} props
 * @param {('default'|'elevated'|'low'|'high'|'glass')} [props.variant='default'] - Card style
 * @param {boolean} [props.interactive=false] - Whether card has hover effects
 * @param {React.ReactNode} props.children - Card content
 */
export function Card({
  variant = 'default',
  interactive = false,
  children,
  className,
  ...props
}) {
  return (
    <div
      className={cn(
        variants[variant],
        interactive && 'transition-transform duration-300 hover:scale-[1.02] cursor-pointer',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Card Header sub-component
 */
export function CardHeader({ className, children, ...props }) {
  return (
    <div className={cn('p-6 pb-0', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Card Content sub-component
 */
export function CardContent({ className, children, ...props }) {
  return (
    <div className={cn('p-6', className)} {...props}>
      {children}
    </div>
  );
}

/**
 * Card Footer sub-component
 */
export function CardFooter({ className, children, ...props }) {
  return (
    <div className={cn('p-6 pt-0 flex items-center gap-4', className)} {...props}>
      {children}
    </div>
  );
}
