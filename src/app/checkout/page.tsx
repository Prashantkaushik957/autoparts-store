'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/store/useCartStore';
import Image from 'next/image';
import { ChevronLeft, CreditCard, Truck, User, Phone, Mail, MapPin } from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [mounted, setMounted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    paymentMethod: 'KASPI',
  });

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (items.length === 0 && !loading) {
    return (
      <div className="min-h-screen bg-white font-sans">
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold mb-4">Ваша корзина пуста</h1>
          <Link href="/products" className="text-[#A12020] font-bold uppercase underline underline-offset-4">
            Вернуться в каталог
          </Link>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      // 1. Create the order in our database
      const orderRes = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          items: items.map(item => ({
            productId: item.id,
            quantity: item.quantity,
            price: item.price
          })),
          total: getTotalPrice(),
        }),
      });

      if (!orderRes.ok) throw new Error('Failed to create order');
      const { orderId } = await orderRes.json();

      // 2. Initiate payment based on method
      const paymentPath = formData.paymentMethod === 'KASPI' ? '/api/payments/kaspi' : '/api/payments/freedom';
      
      const paymentRes = await fetch(paymentPath, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ orderId, amount: getTotalPrice() }),
      });

      if (paymentRes.ok) {
        const { paymentUrl } = await paymentRes.json();
        clearCart();
        // Redirect to payment gateway (mocked)
        window.location.href = paymentUrl;
      } else {
        alert('Заказ создан, но не удалось инициировать оплату. Свяжитесь с менеджером.');
        router.push('/');
      }
    } catch (error) {
      console.error(error);
      alert('Произошла ошибка при оформлении заказа');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB] font-sans text-[#333333]">
      
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2 mb-8 group">
          <Link href="/products" className="flex items-center gap-1 text-sm font-bold text-gray-400 group-hover:text-[#A12020] transition-colors">
            <ChevronLeft size={16} />
            НАЗАД В КАТАЛОГ
          </Link>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Form Section */}
          <div className="flex-grow space-y-8">
            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-lg">
              <h2 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                <span className="bg-[#A12020] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                Контактные данные
              </h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <User size={12} /> ФИО
                  </label>
                  <input
                    required
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-gray-50 border-0 p-4 rounded text-sm focus:ring-2 focus:ring-[#A12020]/20 focus:outline-none"
                    placeholder="Иван Иванов"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Phone size={12} /> Телефон
                  </label>
                  <input
                    required
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-gray-50 border-0 p-4 rounded text-sm focus:ring-2 focus:ring-[#A12020]/20 focus:outline-none"
                    placeholder="+7 (___) ___-__-__"
                  />
                </div>
                <div className="md:col-span-2 space-y-2">
                  <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                    <Mail size={12} /> Email
                  </label>
                  <input
                    required
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-gray-50 border-0 p-4 rounded text-sm focus:ring-2 focus:ring-[#A12020]/20 focus:outline-none"
                    placeholder="example@mail.com"
                  />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-lg">
              <h2 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                <span className="bg-[#A12020] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                Способ доставки
              </h2>
              <div className="space-y-2">
                <label className="text-xs font-black text-gray-400 uppercase tracking-widest flex items-center gap-2">
                  <MapPin size={12} /> Адрес доставки
                </label>
                <textarea
                  required
                  rows={3}
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full bg-gray-50 border-0 p-4 rounded text-sm focus:ring-2 focus:ring-[#A12020]/20 focus:outline-none resize-none"
                  placeholder="Город, улица, дом, квартира"
                />
              </div>
            </div>

            <div className="bg-white p-8 border border-gray-100 shadow-sm rounded-lg">
              <h2 className="text-2xl font-black mb-8 flex items-center gap-3 uppercase tracking-tight">
                <span className="bg-[#A12020] text-white w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                Способ оплаты
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'KASPI' })}
                  className={`p-6 border-2 rounded-lg flex items-center gap-4 transition-all ${
                    formData.paymentMethod === 'KASPI'
                      ? 'border-[#A12020] bg-[#A12020]/5'
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    formData.paymentMethod === 'KASPI' ? 'border-[#A12020]' : 'border-gray-300'
                  }`}>
                    {formData.paymentMethod === 'KASPI' && <div className="w-3 h-3 bg-[#A12020] rounded-full" />}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">Kaspi Pay</p>
                    <p className="text-xs text-gray-500 mt-1">Оплата через приложение Kaspi.kz</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, paymentMethod: 'CARD' })}
                  className={`p-6 border-2 rounded-lg flex items-center gap-4 transition-all ${
                    formData.paymentMethod === 'CARD'
                      ? 'border-[#A12020] bg-[#A12020]/5'
                      : 'border-gray-100 hover:border-gray-200'
                  }`}
                >
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                    formData.paymentMethod === 'CARD' ? 'border-[#A12020]' : 'border-gray-300'
                  }`}>
                    {formData.paymentMethod === 'CARD' && <div className="w-3 h-3 bg-[#A12020] rounded-full" />}
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-gray-900">Банковская карта</p>
                    <p className="text-xs text-gray-500 mt-1">Visa, Mastercard, Maestro</p>
                  </div>
                </button>
              </div>
            </div>
          </div>

          {/* Sticky Summary Section */}
          <div className="lg:w-96">
            <div className="bg-white border border-gray-100 shadow-sm rounded-lg sticky top-8 overflow-hidden">
              <div className="bg-[#333333] p-6 text-white text-center">
                <h3 className="font-black uppercase tracking-widest text-sm">Ваш заказ</h3>
              </div>
              
              <div className="p-6">
                <div className="space-y-4 mb-6 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                  {items.map((item) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="relative w-12 h-12 bg-gray-50 rounded overflow-hidden flex-shrink-0">
                        <Image src={item.image} alt={item.name} fill className="object-cover" />
                      </div>
                      <div className="flex-grow">
                        <p className="text-xs font-bold text-gray-900 line-clamp-1">{item.name}</p>
                        <p className="text-[10px] text-gray-400 mt-0.5">{item.quantity} шт. × {item.price.toLocaleString()} ₸</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border-t border-dashed border-gray-200 py-6 space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Товары ({items.length})</span>
                    <span className="font-bold">{getTotalPrice().toLocaleString()} ₸</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-500">Доставка</span>
                    <span className="text-green-600 font-bold uppercase text-xs">Бесплатно</span>
                  </div>
                </div>

                <div className="border-t border-gray-100 pt-6">
                  <div className="flex justify-between items-center mb-8">
                    <span className="text-gray-900 font-black uppercase text-xs tracking-widest">Итого к оплате:</span>
                    <span className="text-2xl font-black text-[#A12020]">
                      {getTotalPrice().toLocaleString()} ₸
                    </span>
                  </div>

                  <form onSubmit={handleSubmit}>
                    <button
                      disabled={loading}
                      type="submit"
                      className="w-full bg-[#A12020] py-5 text-white font-black uppercase tracking-widest hover:bg-[#801818] transition-all shadow-lg shadow-[#A12020]/20 disabled:opacity-50 flex items-center justify-center gap-3"
                    >
                      {loading ? (
                        'ОФОРМЛЕНИЕ...'
                      ) : (
                        <>
                          ПОДТВЕРДИТЬ ЗАКАЗ
                        </>
                      )}
                    </button>
                  </form>
                  
                  <div className="mt-4 flex items-center justify-center gap-4 text-gray-300">
                    <CreditCard size={20} />
                    <Truck size={20} />
                    <div className="w-[1px] h-4 bg-gray-200" />
                    <p className="text-[9px] font-bold uppercase tracking-widest">Secure Checkout</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
