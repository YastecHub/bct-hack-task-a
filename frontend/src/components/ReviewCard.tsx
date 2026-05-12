import { MessageSquareQuote, Brain, Volume2 } from 'lucide-react'
import { StarRating } from './StarRating'
import type { ReviewResponse } from '../lib/api'

interface ReviewCardProps {
  result: ReviewResponse
}

export function ReviewCard({ result }: ReviewCardProps) {
  return (
    <div className="mt-8 space-y-4 animate-fade-in">
      {/* Rating */}
      <div className="rounded-2xl bg-gray-900 border border-gray-800 p-5">
        <p className="text-xs uppercase tracking-widest text-gray-500 mb-2">Rating</p>
        <StarRating rating={result.rating} />
      </div>

      {/* Review Text */}
      <div className="rounded-2xl bg-gray-900 border border-gray-800 p-5">
        <div className="flex items-center gap-2 mb-3">
          <MessageSquareQuote size={16} className="text-green-400" />
          <p className="text-xs uppercase tracking-widest text-gray-500">Review</p>
        </div>
        <p className="text-gray-100 leading-relaxed text-[15px]">{result.review_text}</p>

        {/* YarnGPT placeholder */}
        <button
          onClick={() => alert('YarnGPT integration coming soon! 🎙️')}
          className="mt-4 flex items-center gap-2 rounded-xl bg-green-600/20 border border-green-600/40 px-4 py-2 text-sm text-green-400 hover:bg-green-600/30 transition-colors cursor-pointer"
        >
          <Volume2 size={15} />
          Listen in Naija Voice
        </button>
      </div>

      {/* Reasoning / CoT */}
      <div className="rounded-2xl bg-gray-900 border border-gray-800 p-5">
        <div className="flex items-center gap-2 mb-3">
          <Brain size={16} className="text-purple-400" />
          <p className="text-xs uppercase tracking-widest text-gray-500">Chain-of-Thought Reasoning</p>
        </div>
        <p className="text-gray-400 leading-relaxed text-sm italic">{result.reasoning}</p>
      </div>
    </div>
  )
}
