'use client'; // Client component to use the useCart hook

import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { notFound } from 'next/navigation';
import Image from 'next/image';

// Note: We are not using generateStaticParams here for simplicity,
// but in a real app, you would pre-build these pages.

export default function ProductDetailPage({ params }: { params: { productId: string } }) {
  const { productId } = params;
  const product = products.find((p) => p.id === parseInt(productId, 10));
  const { addToCart } = useCart();

  if (!product) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full h-96 rounded-lg overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={product.name}
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="text-right">
          <h1 className="text-4xl font-extrabold mb-4">{product.name}</h1>
          <p className="text-2xl text-blue-400 font-semibold mb-6">
            {product.price.toLocaleString('fa-IR')} تومان
          </p>
          <p className="text-lg text-gray-300 mb-8">{product.description}</p>
          <button
            onClick={() => addToCart(product)}
            className="bg-blue-600 text-white font-bold py-3 px-8 rounded-lg hover:bg-blue-700 transition-colors text-lg"
          >
            افزودن به سبد خرید
          </button>
        </div>
      </div>
    </div>
  );
}
