// app/categories/[slug]/page.tsx
import { getCategory, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ProductGrid from '@/components/ProductGrid'

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)
  const categoryImage = category.metadata?.category_image
  const description = getMetafieldValue(category.metadata?.description)

  return (
    <div>
      {categoryImage && (
        <div className="relative h-64 md:h-96 bg-gray-200 overflow-hidden">
          <img
            src={`${categoryImage.imgix_url}?w=2400&h=800&fit=crop&auto=format,compress`}
            alt={category.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="text-center text-white">
              <h1 className="text-4xl md:text-5xl font-bold mb-2">{category.title}</h1>
              {description && <p className="text-lg max-w-2xl mx-auto px-4">{description}</p>}
            </div>
          </div>
        </div>
      )}

      <div className="container mx-auto px-4 py-12">
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:text-brand-600">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/categories" className="hover:text-brand-600">Categories</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{category.title}</span>
        </nav>

        {!categoryImage && (
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900">{category.title}</h1>
            {description && <p className="text-gray-600 mt-2">{description}</p>}
          </div>
        )}

        <div className="mb-6 text-gray-600">{products.length} products</div>

        {products.length === 0 ? (
          <div className="text-center py-16 text-gray-500">No products in this category yet.</div>
        ) : (
          <ProductGrid products={products} />
        )}
      </div>
    </div>
  )
}