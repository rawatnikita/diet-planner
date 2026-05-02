import { cn } from '@utils/cn';

/**
 * Material Symbols Icon wrapper
 * @param {Object} props
 * @param {string} props.name - Icon name from Material Symbols
 * @param {('sm'|'md'|'lg'|'xl')} [props.size='md'] - Icon size
 * @param {boolean} [props.filled=false] - Whether icon is filled
 * @param {string} [props.className] - Additional classes
 */
export function Icon({ 
  name, 
  size = 'md', 
  filled = false, 
  className,
  ...props 
}) {
  const sizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl',
  };
  
  return (
    <span
      className={cn(
        'material-symbols-outlined',
        sizes[size],
        filled && "[font-variation-settings:'FILL'_1]",
        className
      )}
      {...props}
    >
      {name}
    </span>
  );
}
