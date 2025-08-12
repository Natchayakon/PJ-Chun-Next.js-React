import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="bg-white shadow sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-3xl font-extrabold text-green-700 tracking-wide drop-shadow-lg">
          🌵 Cactus Cute Shop
        </h1>
        <ul className="flex space-x-6">
          <li><Link href="/" className="px-3 py-1 rounded-lg font-semibold uppercase hover:bg-green-100 hover:text-green-700">Home</Link></li>
          <li><Link href="/shop" className="px-3 py-1 rounded-lg font-semibold uppercase hover:bg-green-100 hover:text-green-700">Shop</Link></li>
          <li><Link href="/cart" className="px-3 py-1 rounded-lg font-semibold uppercase hover:bg-green-100 hover:text-green-700">Cart</Link></li>
          <li><Link href="/contact" className="px-3 py-1 rounded-lg font-semibold uppercase hover:bg-green-100 hover:text-green-700">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}