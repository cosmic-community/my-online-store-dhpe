import Link from 'next/link'

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-brand-50 via-white to-purple-50 overflow-hidden">
      <div className="container mx-auto px-4 py-20 md:py-28">
        <div className="max-w-3xl">
          <div className="inline-block px-4 py-1 bg-brand-100 text-brand-700 rounded-full text-sm font-medium mb-6">
            ✨ New Arrivals This Week
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-6">
            Discover Products You'll <span className="text-brand-600">Love</span>
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl">
            Curated collections, exceptional quality, and prices you can feel good about. Shop the latest trends today.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/products"
              className="bg-brand-600 hover:bg-brand-700 text-white px-8 py-4 rounded-xl font-semibold transition-colors"
            >
              Shop Now
            </Link>
            <Link
              href="/categories"
              className="bg-white hover:bg-gray-50 text-gray-900 px-8 py-4 rounded-xl font-semibold border border-gray-200 transition-colors"
            >
              Browse Categories
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}