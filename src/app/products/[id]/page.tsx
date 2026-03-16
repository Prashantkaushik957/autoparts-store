'use client';

import { useState, useEffect, use } from 'react';
import Link from 'next/link';
import { useCartStore } from '@/store/useCartStore';
import { ShoppingCart } from 'lucide-react';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { addItem } = useCartStore();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProduct() {
      try {
        const res = await fetch(`/api/products`);
        const data = await res.json();
        const found = data.find((p: any) => p.id === id);
        setProduct(found);
        setLoading(false);
      } catch (e) {
        console.error("Failed to fetch product", e);
        setLoading(false);
      }
    }
    fetchProduct();
  }, [id]);

  if (loading) return <div className="p-10 text-center uppercase font-bold text-gray-400">Загрузка...</div>;
  if (!product) return <div className="p-10 text-center uppercase font-bold text-gray-400">Товар не найден.</div>;

  return (
    <div className="min-h-screen bg-white font-sans text-[#333333]">
      
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Breadcrumb Bar */}
        <div className="bg-[#F2F2F2] p-4 flex items-center mb-10 text-sm font-bold text-[#333333] uppercase">
          <Link href="/" className="hover:text-[#A12020]">Главная</Link>
          <span className="mx-2">/</span>
          <Link href="/products" className="hover:text-[#A12020]">Каталог</Link>
          <span className="mx-2">/</span>
          <span className="text-[#A12020] line-clamp-1">{product.name}</span>
        </div>

        <div className="bg-white border border-gray-100 flex flex-col lg:flex-row shadow-sm">
          {/* Detailed Image Section */}
          <div className="lg:w-1/2 p-6 md:p-12 border-b lg:border-b-0 lg:border-r border-gray-50 flex items-center justify-center bg-white">
            <div className="aspect-square w-full max-w-lg overflow-hidden flex items-center justify-center">
              <img
                src={product.imageUrls[0] || '/placeholder-part.jpg'}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            </div>
          </div>

          {/* Product Details Section */}
          <div className="lg:w-1/2 p-8 md:p-12">
            <h1 className="text-3xl font-black text-[#333333] mb-6 tracking-tight uppercase leading-tight">
              {product.name}
            </h1>

            <div className="bg-gray-50 p-6 mb-8 border-l-4 border-[#A12020]">
              <div className="text-sm text-gray-600 mb-2 font-bold uppercase tracking-wider">Цена:</div>
              <div className="text-4xl font-black text-[#A12020]">
                {product.price.toLocaleString()} ₸
              </div>
            </div>

            <div className="space-y-6 text-sm mb-10">
              <div className="flex border-b border-gray-100 pb-3">
                <span className="w-32 font-black uppercase text-gray-400">Артикул:</span>
                <span className="font-bold text-gray-900">{product.sku}</span>
              </div>
              <div className="flex border-b border-gray-100 pb-3">
                <span className="w-32 font-black uppercase text-gray-400">Наличие:</span>
                <span className="font-bold text-green-600 uppercase">В наличии</span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="font-black uppercase text-gray-400">Описание:</span>
                <p className="text-gray-600 leading-relaxed font-medium bg-gray-50 p-4 rounded text-xs italic">
                  {product.description || "Кузовная деталь высокого качества. Соответствует всем стандартам производителя. Прямая поставка с заводов."}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
               <button 
                onClick={() => addItem({
                  id: product.id,
                  name: product.name,
                  price: product.price,
                  images: product.imageUrls,
                  sku: product.sku
                })}
                className="flex-1 bg-[#A12020] py-5 text-white font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg text-sm flex items-center justify-center gap-2"
               >
                 <ShoppingCart size={18} />
                 В КОРЗИНУ
               </button>
               <a 
                href={`https://wa.me/77478080808?text=Здравствуйте,%20интересует%20${encodeURIComponent(product.name)}%20(SKU:%20${product.sku})`}
                target="_blank"
                className="flex-1 bg-green-500 py-5 text-white font-black uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg text-sm text-center flex items-center justify-center gap-2"
               >
                 WHATSAPP
               </a>
            </div>
            
            <p className="text-[10px] text-gray-400 mt-6 font-bold text-center uppercase tracking-[0.1em]">
              Гарантия совместимости при подборе нашими специалистами
            </p>
          </div>
        </div>
      </main>
    </div>
  );
}
