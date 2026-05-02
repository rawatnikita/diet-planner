import { cn } from "@utils/cn";

/**
 * Loading spinner component
 * @param {Object} props
 * @param {('sm'|'md'|'lg')} [props.size='md'] - Spinner size
 * @param {string} [props.className] - Additional classes
 */
export function LoadingSpinner({ size = "md", className }) {
  const sizes = {
    sm: "w-4 h-4 border-2",
    md: "w-8 h-8 border-3",
    lg: "w-12 h-12 border-4",
  };

  return (
    <div
      className={cn(
        "animate-spin rounded-full border-primary border-t-transparent",
        sizes[size],
        className,
      )}
    />
  );
}

/**
 * Full page loading state with centered spinner
 */
export function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-surface">
      <LoadingSpinner size="lg" />
    </div>
  );
}

/**
 * Skeleton loader for content cards
 */
export function Skeleton({ className, children }) {
  return (
    <div
      className={cn(
        "animate-pulse bg-surface-container-high rounded-xl",
        className,
      )}
    >
      {children}
    </div>
  );
}

/**
 * Error state component with retry button
 * @param {Object} props
 * @param {string} [props.title='Something went wrong'] - Error title
 * @param {string} [props.message] - Additional error message
 * @param {Function} [props.onRetry] - Callback when retry button is clicked
 */
export function ErrorState({
  title = "Something went wrong",
  message,
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center">
      <div className="w-16 h-16 rounded-full bg-error-container flex items-center justify-center mb-4">
        <span className="material-symbols-outlined text-error text-3xl">
          error_outline
        </span>
      </div>
      <h3 className="text-lg font-bold text-on-surface mb-2">{title}</h3>
      {message && (
        <p className="text-sm text-on-surface-variant mb-4">{message}</p>
      )}
      {onRetry && (
        <button
          onClick={onRetry}
          className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-full text-sm font-bold hover:bg-primary-dim transition-colors"
        >
          <span className="material-symbols-outlined text-sm">refresh</span>
          Try Again
        </button>
      )}
    </div>
  );
}
