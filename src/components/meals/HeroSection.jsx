import { cn } from '@utils/cn';
import { Icon } from '@components/ui/Icon';
import { formatNumber } from '@utils/formatters';

/**
 * Instagram Reel-style hero section with full-bleed image
 * @param {Object} props
 * @param {import('../../types').Meal} props.meal - Meal data
 * @param {Function} props.onBack - Back button handler
 * @param {string} [props.className] - Additional classes
 */
export function HeroSection({ meal, onBack, className }) {
  return (
    <section className={cn('relative h-[70vh] w-full', className)}>
      {/* Full-bleed Hero Image */}
      <img
        src={meal.imageUrl}
        alt={meal.name}
        className="w-full h-full object-cover"
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/60" />
      
      {/* Top Navigation */}
      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-6 pt-safe">
        <button
          onClick={onBack}
          className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/30 transition-colors"
        >
          <Icon name="arrow_back" size="sm" />
        </button>
        
        {/* Action Buttons */}
        <div className="flex gap-2">
          <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/30 transition-colors">
            <Icon name="favorite" size="sm" />
          </button>
          <button className="w-10 h-10 rounded-full bg-black/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/30 transition-colors">
            <Icon name="share" size="sm" />
          </button>
        </div>
      </div>
      
      {/* Bottom Content */}
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
        {/* Chef Info */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
            <img 
              src={meal.chefAvatarUrl} 
              alt={meal.chefName}
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-white font-bold text-sm drop-shadow-md">
            {meal.chefName}
          </span>
        </div>
        
        {/* Engagement Stats */}
        <div className="flex flex-col gap-4 text-white">
          <div className="flex flex-col items-center">
            <Icon name="favorite" size="md" filled className="drop-shadow-md" />
            <span className="text-xs font-bold drop-shadow-md">
              {formatNumber(meal.likes)}
            </span>
          </div>
          <div className="flex flex-col items-center">
            <Icon name="chat_bubble" size="md" className="drop-shadow-md" />
            <span className="text-xs font-bold drop-shadow-md">
              {formatNumber(meal.comments)}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * Compact hero for alternative layout (non-reel style)
 */
export function CompactHero({ meal, onBack, className }) {
  return (
    <section className={cn('relative h-80 w-full rounded-b-[3rem] overflow-hidden', className)}>
      <img
        src={meal.imageUrl}
        alt={meal.name}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />
      
      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-6 left-6 w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/30 transition-colors"
      >
        <Icon name="arrow_back" size="sm" />
      </button>
      
      {/* Title Overlay */}
      <div className="absolute bottom-6 left-6 right-6">
        <span className="text-[#775600] font-extrabold tracking-widest text-xs uppercase bg-secondary-container px-3 py-1 rounded-full">
          {meal.category}
        </span>
        <h2 className="text-4xl font-extrabold text-white leading-tight mt-3 drop-shadow-lg">
          {meal.name}
        </h2>
      </div>
    </section>
  );
}
