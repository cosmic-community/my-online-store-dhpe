import type { Variant } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function VariantsList({ variants }: { variants: Variant[] }) {
  if (!variants || variants.length === 0) return null

  return (
    <div className="flex flex-wrap gap-2">
      {variants.map(variant => {
        if (!variant) return null
        const name = getMetafieldValue(variant.metadata?.variant_name) || variant.title
        const stock = variant.metadata?.stock
        const priceModifier = variant.metadata?.price_modifier
        const inStock = stock === undefined || stock === null || Number(stock) > 0

        return (
          <button
            key={variant.id}
            disabled={!inStock}
            className={`px-4 py-2 rounded-lg border-2 font-medium text-sm transition-colors ${
              inStock
                ? 'border-gray-200 hover:border-brand-600 hover:text-brand-600 text-gray-900'
                : 'border-gray-100 text-gray-400 cursor-not-allowed line-through'
            }`}
          >
            {name}
            {priceModifier !== undefined && priceModifier !== null && Number(priceModifier) !== 0 && (
              <span className="ml-2 text-xs text-gray-500">
                {Number(priceModifier) > 0 ? '+' : ''}${Number(priceModifier).toFixed(2)}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}