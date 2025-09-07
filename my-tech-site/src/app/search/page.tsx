'use client';

import { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';

import { articles, Article } from '@/data/articles';
import { products, Product } from '@/data/products';

export default function SearchPage() {
  const searchParams = useSearchParams();
  const [query, setQuery] = useState('');
  const [filteredArticles, setFilteredArticles] = useState<Article[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);

  useEffect(() => {
    const initialQuery = searchParams.get('q') || '';
    setQuery(initialQuery);
    performSearch(initialQuery);
  }, [searchParams]);

  const performSearch = (searchTerm: string) => {
    if (!searchTerm) {
      setFilteredArticles([]);
      setFilteredProducts([]);
      return;
    }

    const lowerCaseQuery = searchTerm.toLowerCase();

    const articleResults = articles.filter(
      (article) =>
        article.title.toLowerCase().includes(lowerCaseQuery) ||
        article.summary.toLowerCase().includes(lowerCaseQuery) ||
        article.content.toLowerCase().includes(lowerCaseQuery)
    );

    const productResults = products.filter(
      (product) =>
        product.name.toLowerCase().includes(lowerCaseQuery) ||
        product.description.toLowerCase().includes(lowerCaseQuery)
    );

    setFilteredArticles(articleResults);
    setFilteredProducts(productResults);
  };

  const handleSearch = (e: React.FormEvent) => {
      e.preventDefault();
      performSearch(query);
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center mb-8">جستجو در سایت</h1>
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="جستجو در مقالات و محصولات..."
            className="w-full p-4 pr-12 text-lg bg-gray-800 rounded-full border-2 border-gray-700 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
          <button type="submit" className="absolute left-4 top-1/2 -translate-y-1/2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
        </div>
      </form>

      <div>
        {query && (filteredArticles.length > 0 || filteredProducts.length > 0) ? (
          <>
            {/* Articles Results */}
            {filteredArticles.length > 0 && (
              <section className="mb-12">
                <h2 className="text-3xl font-bold mb-6">نتایج مقالات ({filteredArticles.length})</h2>
                <div className="space-y-4">
                  {filteredArticles.map(article => (
                    <Link key={article.slug} href={`/blog/${article.slug}`} className="block bg-gray-800 p-4 rounded-lg hover:bg-gray-700">
                      <h3 className="text-xl font-bold text-blue-400">{article.title}</h3>
                      <p className="text-gray-400">{article.summary}</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {/* Products Results */}
            {filteredProducts.length > 0 && (
              <section>
                <h2 className="text-3xl font-bold mb-6">نتایج محصولات ({filteredProducts.length})</h2>
                 <div className="space-y-4">
                  {filteredProducts.map(product => (
                    <Link key={product.id} href={`/store/${product.id}`} className="block bg-gray-800 p-4 rounded-lg hover:bg-gray-700">
                      <h3 className="text-xl font-bold text-blue-400">{product.name}</h3>
                      <p className="text-gray-400">{product.price.toLocaleString('fa-IR')} تومان</p>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </>
        ) : (
          query && <p className="text-center text-xl text-gray-400">هیچ نتیجه‌ای برای "{query}" یافت نشد.</p>
        )}
      </div>
    </div>
  );
}
