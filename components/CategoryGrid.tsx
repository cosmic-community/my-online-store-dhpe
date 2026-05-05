import Link from 'next/link'
import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CategoryGrid({ categories }: { categories: Category[] }) {
  if (!categories || categories.length === 0) {
    return <div className="text-gray-500 text-center py-8">No categories.</div>
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {categories.map(category => {
        if (!category) return null
        const image = category.metadata?.category_image
        const description = getMetafieldValue(category.metadata?.description)

        return (
          <Link
            key={category.id}
            href={`/categories/${category.slug}`}
            className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-200"
          >
            {image && (
              <img
                src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
                alt={category.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
              <h3 className="font-bold text-lg">{category.title}</h3>
              {description && (
                <p className="text-sm text-white/80 line-clamp-1">{description}</p>
              )}
            </div>
          </Link>
        )
      })}
    </div>
  )
}