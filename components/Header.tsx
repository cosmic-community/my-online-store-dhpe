import Link from 'next/link'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 backdrop-blur bg-white/90">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold text-gray-900">
            <span className="text-2xl">🛍️</span>
            My Online Store
          </Link>
          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" className="text-gray-700 hover:text-brand-600 font-medium">Home</Link>
            <Link href="/products" className="text-gray-700 hover:text-brand-600 font-medium">Products</Link>
            <Link href="/categories" className="text-gray-700 hover:text-brand-600 font-medium">Categories</Link>
            <Link href="/reviews" className="text-gray-700 hover:text-brand-600 font-medium">Reviews</Link>
          </nav>
          <button className="bg-brand-600 hover:bg-brand-700 text-white px-4 py-2 rounded-lg font-medium text-sm">
            Cart (0)
          </button>
        </div>
      </div>
    </header>
  )
}