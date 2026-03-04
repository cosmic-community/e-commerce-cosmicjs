import { Star } from 'lucide-react';
import clsx from 'clsx';

interface StarRatingProps {
  rating: number; // 1-5
  size?: 'sm' | 'md' | 'lg';
  interactive?: boolean;
  onRate?: (rating: number) => void;
  className?: string;
}

export default function StarRating({ 
  rating, 
  size = 'md', 
  interactive = false,
  onRate,
  className 
}: StarRatingProps) {
  const stars = [1, 2, 3, 4, 5];
  
  const sizeClass = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-6 h-6'
  };

  return (
    <div className={clsx("flex gap-1", className)}>
      {stars.map((star) => (
        <button
          key={star}
          type={interactive ? 'button' : undefined}
          disabled={!interactive}
          onClick={() => onRate?.(star)}
          className={clsx(
            "transition-colors",
            interactive ? "cursor-pointer hover:scale-110" : "cursor-default",
            star <= rating ? "text-yellow-400 fill-yellow-400" : "text-gray-200 fill-gray-100"
          )}
        >
          <Star className={sizeClass[size]} />
        </button>
      ))}
    </div>
  );
}