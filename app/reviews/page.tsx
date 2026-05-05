import { getReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export const metadata = { title: 'Reviews | My Online Store' }

export default async function ReviewsPage() {
  const reviews = await getReviews()

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.metadata?.rating || 0), 0) / reviews.length
    : 0

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-gray-900">Customer Reviews</h1>
        <p className="text-gray-600 mt-2">
          {reviews.length} reviews · Average rating {avgRating.toFixed(1)}/5
        </p>
      </div>
      {reviews.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No reviews yet.</div>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map(review => (
            <ReviewCard key={review.id} review={review} showProduct />
          ))}
        </div>
      )}
    </div>
  )
}