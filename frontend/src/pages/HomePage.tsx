import { useState } from 'react'
import { AlertCircle } from 'lucide-react'
import { ReviewForm } from '../components/ReviewForm'
import { ReviewCard } from '../components/ReviewCard'
import { generateReview } from '../lib/api'
import type { ReviewRequest, ReviewResponse } from '../lib/api'

export function HomePage() {
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<ReviewResponse | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (data: ReviewRequest) => {
    setLoading(true)
    setError(null)
    setResult(null)
    try {
      const response = await generateReview(data)
      setResult(response)
    } catch (err: unknown) {
      const msg =
        (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail ||
        'Something went wrong. Check that the backend is running.'
      setError(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 px-4 py-10">
      <div className="mx-auto max-w-2xl">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-green-600/10 border border-green-600/30 px-4 py-1.5 text-xs text-green-400 mb-4">
            🇳🇬 DSN × BCT Hackathon — Task A
          </div>
          <h1 className="text-3xl font-bold text-white">Naija Review Generator</h1>
          <p className="mt-2 text-gray-400 text-sm">
            Simulate authentic Nigerian user reviews powered by LLM
          </p>
        </div>

        {/* Form Card */}
        <div className="rounded-2xl bg-gray-900/60 border border-gray-800 p-6 backdrop-blur">
          <ReviewForm onSubmit={handleSubmit} loading={loading} />
        </div>

        {/* Error */}
        {error && (
          <div className="mt-4 flex items-start gap-3 rounded-xl bg-red-900/20 border border-red-700/40 p-4 text-sm text-red-400">
            <AlertCircle size={16} className="mt-0.5 shrink-0" />
            {error}
          </div>
        )}

        {/* Result */}
        {result && <ReviewCard result={result} />}
      </div>
    </div>
  )
}
