import Link from 'next/link'
import type { Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ProductCard({ product }: { product: Product }) {
  if (!product) return null

  const featuredImage = product.metadata?.featured_image
  const price = product.metadata?.price
  const inventoryStatus = getMetafieldValue(product.metadata?.inventory_status)
  const category = product.metadata?.category
  const description = getMetafieldValue(product.metadata?.description)

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden relative">
        {featuredImage ? (
          <img
            src={`${featuredImage.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No image
          </div>
        )}
        {inventoryStatus && (
          <div className="absolute top-3 right-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              inventoryStatus.toLowerCase().includes('stock')
                ? 'bg-green-100 text-green-800'
                : 'bg-yellow-100 text-yellow-800'
            }`}>
              {inventoryStatus}
            </span>
          </div>
        )}
      </div>
      <div className="p-5">
        {category && (
          <div className="text-xs text-brand-600 font-medium uppercase tracking-wide mb-1">
            {category.title}
          </div>
        )}
        <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-brand-600 transition-colors">
          {product.title}
        </h3>
        {description && (
          <p className="text-sm text-gray-500 line-clamp-2 mb-3">{description}</p>
        )}
        {price !== undefined && price !== null && (
          <div className="text-xl font-bold text-gray-900">
            ${Number(price).toFixed(2)}
          </div>
        )}
      </div>
    </Link>
  )
}