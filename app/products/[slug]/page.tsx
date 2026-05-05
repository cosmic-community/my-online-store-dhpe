// app/products/[slug]/page.tsx
import { getProduct, getReviewsByProduct } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReviewCard from '@/components/ReviewCard'
import VariantsList from '@/components/VariantsList'
import StarRating from '@/components/StarRating'

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const reviews = await getReviewsByProduct(product.id)
  const featuredImage = product.metadata?.featured_image
  const gallery = product.metadata?.gallery || []
  const variants = product.metadata?.variants || []
  const category = product.metadata?.category
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const price = product.metadata?.price

  const avgRating = reviews.length > 0
    ? reviews.reduce((sum, r) => sum + (r.metadata?.rating || 0), 0) / reviews.length
    : 0

  return (
    <div className="container mx-auto px-4 py-12">
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/" className="hover:text-brand-600">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/products" className="hover:text-brand-600">Products</Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{product.title}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-12">
        <div>
          {featuredImage && (
            <div className="aspect-square bg-white rounded-2xl overflow-hidden mb-4">
              <img
                src={`${featuredImage.imgix_url}?w=1200&h=1200&fit=crop&auto=format,compress`}
                alt={product.title}
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {gallery.length > 0 && (
            <div className="grid grid-cols-4 gap-2">
              {gallery.slice(0, 4).map((img, idx) => (
                <div key={idx} className="aspect-square bg-white rounded-lg overflow-hidden">
                  <img
                    src={`${img.imgix_url}?w=300&h=300&fit=crop&auto=format,compress`}
                    alt={`${product.title} ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="inline-block text-sm text-brand-600 font-medium mb-2 hover:text-brand-700"
            >
              {category.title}
            </Link>
          )}
          <h1 className="text-4xl font-bold text-gray-900 mb-4">{product.title}</h1>

          {reviews.length > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <StarRating rating={avgRating} />
              <span className="text-gray-600">({reviews.length} reviews)</span>
            </div>
          )}

          {price !== undefined && price !== null && (
            <div className="text-3xl font-bold text-gray-900 mb-4">
              ${Number(price).toFixed(2)}
            </div>
          )}

          {inventoryStatus && (
            <div className="mb-6">
              <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                inventoryStatus.toLowerCase().includes('stock')
                  ? 'bg-green-100 text-green-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {inventoryStatus}
              </span>
            </div>
          )}

          {product.metadata?.description && (
            <div className="prose text-gray-700 mb-8">
              <p>{getMetafieldValue(product.metadata.description)}</p>
            </div>
          )}

          {variants.length > 0 && (
            <div className="mb-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">Available Variants</h3>
              <VariantsList variants={variants} />
            </div>
          )}

          <button className="w-full bg-brand-600 hover:bg-brand-700 text-white font-semibold py-4 px-8 rounded-xl transition-colors">
            Add to Cart
          </button>
        </div>
      </div>

      {reviews.length > 0 && (
        <section className="mt-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {reviews.map(review => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}