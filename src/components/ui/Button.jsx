import { cn } from '@utils/cn';

/**
 * Button variants based on design system
 * - primary: Full roundedness with Primary-to-Primary-Dim gradient
 * - secondary: Surface-container-highest background with primary text
 * - tertiary: Ghost style with no background
 * - glass: Semi-transparent with backdrop blur
 */
const variants = {
  primary: 'bg-gradient-to-b from-primary to-primary-dim text-on-primary shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 active:scale-[0.98]',
  secondary: 'bg-surface-container-highest text-primary hover:bg-surface-container-high active:scale-[0.98]',
  tertiary: 'bg-transparent text-primary hover:bg-primary/5 active:scale-[0.98]',
  glass: 'bg-surface/80 backdrop-blur-glass text-on-surface border border-outline-variant/20 hover:bg-surface/90',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
  icon: 'p-3',
};

/**
 * Button Component
 * @param {Object} props
 * @param {('primary'|'secondary'|'tertiary'|'glass')} [props.variant='primary'] - Button style variant
 * @param {('sm'|'md'|'lg'|'icon')} [props.size='md'] - Button size
 * @param {boolean} [props.fullWidth=false] - Whether button spans full width
 * @param {boolean} [props.disabled=false] - Whether button is disabled
 * @param {React.ReactNode} props.children - Button content
 * @param {React.ElementType} [props.as='button'] - Element to render as
 */
export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  disabled = false,
  children,
  as: Component = 'button',
  className,
  ...props
}) {
  return (
    <Component
      className={cn(
        'inline-flex items-center justify-center font-headline font-bold rounded-full transition-all duration-200',
        'focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/50',
        variants[variant],
        sizes[size],
        fullWidth && 'w-full',
        disabled && 'opacity-50 cursor-not-allowed pointer-events-none',
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </Component>
  );
}
