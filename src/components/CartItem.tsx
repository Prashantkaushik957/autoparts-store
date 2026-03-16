'use client';

import Image from 'next/image';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCartStore, CartItem } from '@/store/useCartStore';

interface CartItemProps {
  item: CartItem;
}

export default function CartItemComponent({ item }: CartItemProps) {
  const { updateQuantity, removeItem } = useCartStore();

  return (
    <div className="flex items-center gap-4 py-4 border-b border-gray-100 last:border-0">
      <div className="relative w-16 h-16 bg-gray-50 rounded overflow-hidden flex-shrink-0">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
        />
      </div>
      
      <div className="flex-grow">
        <h4 className="text-sm font-medium text-gray-900 line-clamp-1">{item.name}</h4>
        <p className="text-xs text-gray-500 mt-0.5">SKU: {item.sku || 'N/A'}</p>
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-center border border-gray-200 rounded">
            <button
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
              className="p-1 hover:bg-gray-50 text-gray-500"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-xs font-medium">{item.quantity}</span>
            <button
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
              className="p-1 hover:bg-gray-50 text-gray-500"
            >
              <Plus size={14} />
            </button>
          </div>
          <p className="text-sm font-semibold text-[#A12020]">
            {(item.price * item.quantity).toLocaleString()} ₸
          </p>
        </div>
      </div>

      <button
        onClick={() => removeItem(item.id)}
        className="p-2 text-gray-400 hover:text-[#A12020] transition-colors"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
