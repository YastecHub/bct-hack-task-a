import axios from 'axios'

export interface ReviewRequest {
  user_persona: string
  item_name: string
  item_category: string
  item_description: string
  price?: string | number
  metadata?: Record<string, unknown>
}

export interface ReviewResponse {
  rating: number
  review_text: string
  reasoning: string
}

const api = axios.create({ baseURL: '/api' })

export async function generateReview(payload: ReviewRequest): Promise<ReviewResponse> {
  const { data } = await api.post<ReviewResponse>('/generate-review', payload)
  return data
}
