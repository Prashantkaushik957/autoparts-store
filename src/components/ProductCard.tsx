'use client';

import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: {
    id: string;
    sku: string;
    name: string;
    price: number;
    imageUrls: string[];
    stockLevel: number;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCartStore();
  const imageUrl = product.imageUrls[0] || '/placeholder-part.jpg';
  
  return (
    <div className="group flex flex-col bg-white border border-gray-200 p-4 transition-all hover:shadow-md">
      <div className="aspect-square w-full overflow-hidden bg-white mb-4">
        <img
          src={imageUrl}
          alt={product.name}
          className="h-full w-full object-contain object-center"
        />
      </div>
      <div className="flex-1 flex flex-col items-center text-center">
        <h3 className="text-sm font-bold text-gray-900 mb-3 min-h-[40px] line-clamp-2">
          {product.name}
        </h3>
        
        <div className="mb-4">
          <span className="text-sm text-gray-600">Цена: </span>
          <span className="text-lg font-bold text-[#A12020]">
            {product.price.toLocaleString()} ₸
          </span>
        </div>

        <div className="flex flex-col w-full gap-2">
          <button
            onClick={() => addItem({
              id: product.id,
              name: product.name,
              price: product.price,
              images: product.imageUrls,
              sku: product.sku
            })}
            className="w-full bg-[#333333] py-3 text-white text-xs font-bold uppercase tracking-widest hover:bg-black transition-colors flex items-center justify-center gap-2"
          >
            <ShoppingCart size={14} />
            В КОРЗИНУ
          </button>
          
          <Link 
            href={`/products/${product.id}`}
            className="w-full bg-[#A12020] py-3 text-white text-xs font-bold uppercase tracking-widest hover:bg-[#801818] transition-colors text-center"
          >
            подробнее
          </Link>
        </div>
      </div>
    </div>
  );
}
