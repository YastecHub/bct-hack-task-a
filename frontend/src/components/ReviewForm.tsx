import { useState } from 'react'
import { Loader2, Sparkles } from 'lucide-react'
import type { ReviewRequest } from '../lib/api'

interface ReviewFormProps {
  onSubmit: (data: ReviewRequest) => void
  loading: boolean
}

const EXAMPLE_PERSONA =
  "Tunde, 28, Lagos Island. Tech bro. Buys gadgets online. Very picky, rates 3-4 stars mostly. Uses Pidgin heavily. Hates slow delivery and overpriced items."

export function ReviewForm({ onSubmit, loading }: ReviewFormProps) {
  const [form, setForm] = useState<ReviewRequest>({
    user_persona: '',
    item_name: '',
    item_category: '',
    item_description: '',
    price: '',
  })

  const set = (field: keyof ReviewRequest) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => setForm((prev) => ({ ...prev, [field]: e.target.value }))

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(form)
  }

  const inputCls =
    'w-full rounded-xl bg-gray-900 border border-gray-700 px-4 py-2.5 text-sm text-gray-100 placeholder-gray-600 focus:outline-none focus:border-green-500 transition-colors'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* User Persona */}
      <div>
        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1.5">
          User Persona
        </label>
        <textarea
          required
          rows={4}
          placeholder={EXAMPLE_PERSONA}
          value={form.user_persona}
          onChange={set('user_persona')}
          className={inputCls}
        />
      </div>

      {/* Item Name + Category */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1.5">
            Item Name
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Bluetooth Earbuds"
            value={form.item_name}
            onChange={set('item_name')}
            className={inputCls}
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1.5">
            Category
          </label>
          <input
            required
            type="text"
            placeholder="e.g. Electronics"
            value={form.item_category}
            onChange={set('item_category')}
            className={inputCls}
          />
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1.5">
          Item Description
        </label>
        <textarea
          required
          rows={3}
          placeholder="Describe the item — features, quality, specs..."
          value={form.item_description}
          onChange={set('item_description')}
          className={inputCls}
        />
      </div>

      {/* Price */}
      <div>
        <label className="block text-xs uppercase tracking-widest text-gray-500 mb-1.5">
          Price (optional)
        </label>
        <input
          type="text"
          placeholder="e.g. ₦12,500"
          value={form.price as string}
          onChange={set('price')}
          className={inputCls}
        />
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 rounded-xl bg-green-600 hover:bg-green-500 disabled:opacity-50 disabled:cursor-not-allowed px-6 py-3 font-semibold text-white transition-colors"
      >
        {loading ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            Generating Naija Review...
          </>
        ) : (
          <>
            <Sparkles size={18} />
            Generate Review
          </>
        )}
      </button>
    </form>
  )
}
