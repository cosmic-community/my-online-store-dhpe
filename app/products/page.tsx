import { getProducts } from '@/lib/cosmic'
import ProductGrid from '@/components/ProductGrid'

export const metadata = { title: 'All Products | My Online Store' }

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">All Products</h1>
        <p className="text-gray-600 mt-2">{products.length} products available</p>
      </div>
      {products.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No products found.</div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  )
}