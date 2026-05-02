import { Button } from './Button';
import { cn } from '@utils/cn';

/**
 * Error state component for API failures
 * @param {Object} props
 * @param {string} [props.title='Something went wrong'] - Error title
 * @param {string} [props.message] - Error description
 * @param {Function} [props.onRetry] - Retry callback
 * @param {string} [props.className] - Additional classes
 */
export function ErrorState({
  title = 'Something went wrong',
  message = 'We couldn\'t load this content. Please try again.',
  onRetry,
  className,
}) {
  return (
    <div className={cn('flex flex-col items-center justify-center p-8 text-center', className)}>
      <div className="w-16 h-16 rounded-full bg-error/10 flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-error text-3xl">error_outline</span>
      </div>
      <h3 className="text-lg font-bold text-on-surface mb-2">{title}</h3>
      <p className="text-sm text-on-surface-variant mb-6 max-w-xs">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Try Again
        </Button>
      )}
    </div>
  );
}

/**
 * Inline error message
 */
export function ErrorMessage({ children, className }) {
  return (
    <p className={cn('text-sm text-error font-medium', className)}>
      {children}
    </p>
  );
}
