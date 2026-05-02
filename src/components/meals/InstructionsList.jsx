import { cn } from '@utils/cn';

/**
 * Instructions/Steps list with timeline design
 * @param {Object} props
 * @param {import('../../types').InstructionStep[]} props.instructions - List of steps
 * @param {string} [props.className] - Additional classes
 * @param {string} [props.variant='default'] - Style variant
 */
export function InstructionsList({ instructions, className, variant = 'default' }) {
  const isCompact = variant === 'compact';
  
  return (
    <div className={cn('space-y-6', className)}>
      <h3 className="text-2xl font-bold text-on-surface px-2">Instructions</h3>
      
      <div className={cn(
        'space-y-8 relative',
        !isCompact && 'before:absolute before:left-6 before:top-2 before:bottom-2 before:w-0.5 before:bg-primary/10'
      )}>
        {instructions.map((step) => (
          <InstructionStep 
            key={step.step} 
            step={step}
            isCompact={isCompact}
          />
        ))}
      </div>
    </div>
  );
}

function InstructionStep({ step, isCompact }) {
  return (
    <div className={cn(
      'relative flex gap-6',
      isCompact ? 'pl-2' : 'pl-2'
    )}>
      {/* Step Number */}
      <div className={cn(
        'z-10 flex items-center justify-center text-white font-bold shrink-0 rounded-full shadow-lg shadow-primary/20',
        isCompact ? 'w-8 h-8 text-sm bg-primary' : 'w-12 h-12 text-xl bg-primary'
      )}>
        {step.step}
      </div>
      
      {/* Content */}
      <div className={cn(
        'pt-1',
        isCompact ? '' : 'pt-1'
      )}>
        <h4 className={cn(
          'font-bold mb-1',
          isCompact ? 'text-base' : 'text-lg'
        )}>
          {step.title}
        </h4>
        <p className="text-on-surface-variant text-sm leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
}
