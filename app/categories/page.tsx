import { getCategories } from '@/lib/cosmic'
import CategoryGrid from '@/components/CategoryGrid'

export const metadata = { title: 'Categories | My Online Store' }

export default async function CategoriesPage() {
  const categories = await getCategories()

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900">Categories</h1>
        <p className="text-gray-600 mt-2">Browse all {categories.length} categories</p>
      </div>
      {categories.length === 0 ? (
        <div className="text-center py-16 text-gray-500">No categories found.</div>
      ) : (
        <CategoryGrid categories={categories} />
      )}
    </div>
  )
}