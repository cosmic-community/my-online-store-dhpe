import { getProducts, getCategories, getReviews } from '@/lib/cosmic'
import Hero from '@/components/Hero'
import ProductGrid from '@/components/ProductGrid'
import CategoryGrid from '@/components/CategoryGrid'
import ReviewCard from '@/components/ReviewCard'
import Link from 'next/link'

export default async function HomePage() {
  const [products, categories, reviews] = await Promise.all([
    getProducts(),
    getCategories(),
    getReviews()
  ])

  const featuredProducts = products.slice(0, 6)
  const featuredReviews = reviews.slice(0, 3)

  return (
    <div>
      <Hero />

      {categories.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Shop by Category</h2>
              <p className="text-gray-600 mt-2">Browse our curated collections</p>
            </div>
            <Link href="/categories" className="text-brand-600 font-semibold hover:text-brand-700">
              View all →
            </Link>
          </div>
          <CategoryGrid categories={categories.slice(0, 4)} />
        </section>
      )}

      {featuredProducts.length > 0 && (
        <section className="container mx-auto px-4 py-16 bg-white rounded-3xl">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-600 mt-2">Hand-picked just for you</p>
            </div>
            <Link href="/products" className="text-brand-600 font-semibold hover:text-brand-700">
              Shop all →
            </Link>
          </div>
          <ProductGrid products={featuredProducts} />
        </section>
      )}

      {featuredReviews.length > 0 && (
        <section className="container mx-auto px-4 py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900">What Our Customers Say</h2>
            <p className="text-gray-600 mt-2">Real reviews from happy shoppers</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {featuredReviews.map(review => (
              <ReviewCard key={review.id} review={review} showProduct />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}