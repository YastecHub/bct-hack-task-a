import { Star } from 'lucide-react'

interface StarRatingProps {
  rating: number
}

export function StarRating({ rating }: StarRatingProps) {
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = rating >= star
        const half = !filled && rating >= star - 0.5
        return (
          <Star
            key={star}
            size={22}
            className={
              filled
                ? 'fill-yellow-400 text-yellow-400'
                : half
                ? 'fill-yellow-400/50 text-yellow-400'
                : 'text-gray-600'
            }
          />
        )
      })}
      <span className="ml-2 text-lg font-bold text-yellow-400">{rating.toFixed(1)}</span>
    </div>
  )
}
