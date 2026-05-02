import { cn } from '@utils/cn';

/**
 * Page container with consistent padding and safe areas
 * @param {Object} props
 * @param {React.ReactNode} props.children - Page content
 * @param {string} [props.className] - Additional classes
 * @param {boolean} [props.withBottomNav=false] - Whether to add padding for bottom nav
 * @param {boolean} [props.withHeader=false] - Whether to add padding for header
 */
export function PageContainer({
  children,
  className,
  withBottomNav = true,
  withHeader = false,
}) {
  return (
    <main
      className={cn(
        'min-h-screen bg-surface',
        withHeader && 'pt-safe',
        withBottomNav && 'pb-32',
        className
      )}
    >
      {children}
    </main>
  );
}

/**
 * Page header with consistent styling
 */
export function PageHeader({ title, subtitle, action, className }) {
  return (
    <header className={cn('px-6 pt-8 pb-4', className)}>
      <div className="flex items-start justify-between">
        <div>
          {subtitle && (
            <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">
              {subtitle}
            </p>
          )}
          <h1 className="text-2xl font-extrabold font-headline text-on-surface">
            {title}
          </h1>
        </div>
        {action && <div>{action}</div>}
      </div>
    </header>
  );
}
