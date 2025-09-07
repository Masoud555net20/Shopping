'use client';

import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useState, FormEvent } from 'react';
import { useRouter } from 'next/navigation';

const CartIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
  </svg>
);

const SearchIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
  </svg>
);

const SearchBar = () => {
  const [query, setQuery] = useState('');
  const router = useRouter();

  const handleSearch = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    router.push(`/search?q=${query}`);
  };

  return (
    <form onSubmit={handleSearch} className="relative">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="جستجو..."
        className="bg-gray-700 text-white rounded-full py-1 px-4 pl-10 w-48"
      />
      <button type="submit" className="absolute left-3 top-1/2 -translate-y-1/2">
        <SearchIcon />
      </button>
    </form>
  );
};

const Header = () => {
  const { cartCount } = useCart();

  return (
    <header className="bg-gray-800 text-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4 gap-4">
        <div className="text-2xl font-bold">
          <Link href="/">TechSite</Link>
        </div>

        <div className="flex-grow flex justify-center">
           <SearchBar />
        </div>

        <nav className="flex items-center space-x-6">
          <Link href="/blog" className="hover:text-gray-300">وبلاگ</Link>
          <Link href="/store" className="hover:text-gray-300">فروشگاه</Link>
          <Link href="/cart" className="relative hover:text-gray-300">
            <CartIcon />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
