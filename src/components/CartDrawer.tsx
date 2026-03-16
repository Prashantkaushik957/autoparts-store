'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ShoppingCart, X } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import CartItemComponent from './CartItem';

export default function CartDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const { items, getTotalPrice, getItemCount } = useCartStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <>
      {/* Cart Trigger Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="relative p-2 text-gray-800 hover:text-[#A12020] transition-colors"
      >
        <ShoppingCart size={24} />
        {getItemCount() > 0 && (
          <span className="absolute -top-0.5 -right-0.5 bg-[#A12020] text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
            {getItemCount()}
          </span>
        )}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 transition-opacity"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-[60] shadow-2xl transition-transform duration-300 ease-in-out transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-100">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              Корзина <span className="text-sm font-normal text-gray-500">({getItemCount()})</span>
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X size={20} />
            </button>
          </div>

          {/* Items */}
          <div className="flex-grow overflow-y-auto p-6">
            {items.length === 0 ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4 text-gray-400">
                  <ShoppingCart size={32} />
                </div>
                <p className="text-gray-900 font-medium">Ваша корзина пуста</p>
                <p className="text-sm text-gray-500 mt-1">Добавьте товары, чтобы начать покупки</p>
                <button
                  onClick={() => setIsOpen(false)}
                  className="mt-6 px-6 py-2 bg-[#A12020] text-white rounded font-medium hover:bg-[#801818] transition-colors"
                >
                  Вернуться в каталог
                </button>
              </div>
            ) : (
              items.map((item) => (
                <CartItemComponent key={item.id} item={item} />
              ))
            )}
          </div>

          {/* Footer */}
          {items.length > 0 && (
            <div className="p-6 border-t border-gray-100 bg-gray-50">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 font-medium">Итого:</span>
                <span className="text-xl font-bold text-[#A12020]">
                  {getTotalPrice().toLocaleString()} ₸
                </span>
              </div>
              <Link
                href="/checkout"
                onClick={() => setIsOpen(false)}
                className="block w-full py-4 bg-[#A12020] text-white text-center rounded font-bold hover:bg-[#801818] transition-colors uppercase tracking-wider shadow-lg shadow-[#A12020]/20"
              >
                Оформить заказ
              </Link>
              <p className="text-[10px] text-center text-gray-400 mt-4 uppercase tracking-widest">
                Безопасная оплата • Kaspi • Карта
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
