import Link from 'next/link'
import type { Review } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from './StarRating'

export default function ReviewCard({ review, showProduct = false }: { review: Review; showProduct?: boolean }) {
  if (!review) return null

  const reviewerName = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const rating = review.metadata?.rating || 0
  const comment = getMetafieldValue(review.metadata?.comment)
  const product = review.metadata?.product

  return (
    <div className="bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="font-semibold text-gray-900">{reviewerName}</div>
          <StarRating rating={rating} />
        </div>
      </div>
      {comment && (
        <p className="text-gray-700 leading-relaxed mb-4">"{comment}"</p>
      )}
      {showProduct && product && (
        <Link
          href={`/products/${product.slug}`}
          className="inline-flex items-center text-sm text-brand-600 font-medium hover:text-brand-700"
        >
          → {product.title}
        </Link>
      )}
    </div>
  )
}