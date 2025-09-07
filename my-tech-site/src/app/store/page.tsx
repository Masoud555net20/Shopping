'use client'; // This page uses the useCart hook, so it must be a client component

import Link from 'next/link';
import Image from 'next/image';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function StorePage() {
  const { addToCart } = useCart();

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-extrabold text-center mb-12">
        فروشگاه محصولات فناوری
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {products.map((product) => (
          <div key={product.id} className="bg-gray-800 rounded-lg overflow-hidden shadow-lg flex flex-col">
            <Link href={`/store/${product.id}`}>
              <div className="relative w-full h-60">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
            </Link>
            <div className="p-6 flex-grow flex flex-col">
              <h2 className="text-2xl font-bold mb-2 flex-grow">{product.name}</h2>
              <p className="text-xl text-blue-400 font-semibold mb-4">
                {product.price.toLocaleString('fa-IR')} تومان
              </p>
              <button
                onClick={() => addToCart(product)}
                className="bg-blue-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-blue-700 transition-colors w-full"
              >
                افزودن به سبد خرید
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
