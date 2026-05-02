import { cn } from '@utils/cn';

/**
 * Badge/Chip component based on design system
 * Uses full rounding and secondary-container for active state
 */
const variants = {
  primary: 'bg-primary text-white',
  secondary: 'bg-secondary-container text-on-secondary-container',
  tertiary: 'bg-[#20373B] text-white',
  outline: 'bg-transparent border-2 border-primary/30 text-primary',
  ghost: 'bg-surface-container/50 text-on-surface-variant',
};

const sizes = {
  sm: 'px-2.5 py-1 text-[10px]',
  md: 'px-4 py-1.5 text-xs',
  lg: 'px-5 py-2 text-sm',
};

/**
 * Badge Component
 * @param {Object} props
 * @param {('primary'|'secondary'|'tertiary'|'outline'|'ghost')} [props.variant='primary'] - Badge style
 * @param {('sm'|'md'|'lg')} [props.size='md'] - Badge size
 * @param {boolean} [props.uppercase=true] - Whether text is uppercase
 * @param {boolean} [props.tracking=true] - Whether to use wide letter spacing
 * @param {React.ReactNode} props.children - Badge content
 */
export function Badge({
  variant = 'primary',
  size = 'md',
  uppercase = true,
  tracking = true,
  children,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center justify-center rounded-full font-bold',
        variants[variant],
        sizes[size],
        uppercase && 'uppercase',
        tracking && 'tracking-widest',
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
