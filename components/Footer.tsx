import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-gray-50 pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <Link href="/" className="text-xl font-bold tracking-tight">
              STORE<span className="text-primary-600">.</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed">
              Curated essentials for your modern lifestyle. Quality products, sustainable sourcing, and exceptional service.
            </p>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="/products" className="hover:text-black">All Products</Link></li>
              <li><Link href="/collections" className="hover:text-black">Collections</Link></li>
              <li><Link href="/products?sort=new" className="hover:text-black">New Arrivals</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-2 text-sm text-gray-500">
              <li><Link href="#" className="hover:text-black">Help Center</Link></li>
              <li><Link href="#" className="hover:text-black">Shipping & Returns</Link></li>
              <li><Link href="#" className="hover:text-black">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Stay Connected</h3>
            <form className="flex gap-2">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 min-w-0 rounded-md border-gray-300 text-sm focus:border-primary-500 focus:ring-primary-500"
              />
              <button 
                type="submit"
                className="px-4 py-2 bg-black text-white rounded-md text-sm font-medium hover:bg-gray-800 transition-colors"
              >
                Join
              </button>
            </form>
          </div>
        </div>
        
        <div className="border-t border-gray-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-400">
            © {new Date().getFullYear()} Modern Store. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-gray-400">
            <Link href="#" className="hover:text-gray-600">Privacy Policy</Link>
            <Link href="#" className="hover:text-gray-600">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}