import Link from 'next/link';
import { ShoppingCart, Menu, Search } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-gray-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-xl font-bold tracking-tight">
            STORE<span className="text-primary-600">.</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-gray-600">
            <Link href="/products" className="hover:text-black transition-colors">
              Products
            </Link>
            <Link href="/collections" className="hover:text-black transition-colors">
              Collections
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <button className="p-2 text-gray-500 hover:text-black transition-colors" aria-label="Search">
            <Search className="w-5 h-5" />
          </button>
          <button className="p-2 text-gray-500 hover:text-black transition-colors relative" aria-label="Cart">
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
          <button className="md:hidden p-2 text-gray-500 hover:text-black" aria-label="Menu">
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
}