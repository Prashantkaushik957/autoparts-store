'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import Sidebar from '@/components/Sidebar';
import ProductCard from '@/components/ProductCard';
import Pagination from '@/components/Pagination';

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 20; // Replicating the larger grid seen on szap

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);
      const query = searchParams.toString();
      const res = await fetch(`/api/products?${query}`);
      const data = await res.json();
      setProducts(data);
      setLoading(false);
      setCurrentPage(1);
    }
    fetchProducts();
  }, [searchParams]);

  // Pagination logic
  const totalPages = Math.ceil(products.length / itemsPerPage);
  const currentProducts = products.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Search Result Bar */}
      <div className="bg-[#F2F2F2] p-4 flex items-center mb-10 text-sm font-bold text-[#333333] uppercase">
        <svg className="h-5 w-5 mr-3 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        <Link href="/" className="hover:text-[#A12020]">Главная</Link>
        <span className="mx-2">/</span>
        <span className="text-[#A12020]">Каталог</span>
        {searchParams.get('make') && (
           <>
            <span className="mx-2">/</span>
            <span className="text-gray-500">{searchParams.get('make')}</span>
           </>
        )}
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filter */}
        <Sidebar />

        {/* Product Grid Area */}
        <div className="flex-1">
          {/* Internal Top Bar for sorting/view */}
          <div className="border-b border-gray-100 pb-4 mb-8 flex justify-between items-center text-xs font-bold text-gray-400">
            <span>НАЙДЕНО ТОВАРОВ: {products.length}</span>
            <div className="flex items-center gap-4">
               <span>СОРТИРОВАТЬ: </span>
               <select className="bg-transparent border-0 text-gray-900 font-bold focus:ring-0 p-0 pr-4">
                 <option>ПО УМОЛЧАНИЮ</option>
                 <option>СНАЧАЛА ДЕШЕВЛЕ</option>
                 <option>СНАЧАЛА ДОРОЖЕ</option>
               </select>
            </div>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 animate-pulse">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="h-80 bg-gray-50 border border-gray-100"></div>
              ))}
            </div>
          ) : products.length === 0 ? (
            <div className="py-20 text-center border-2 border-dashed border-gray-100 rounded-lg">
              <p className="text-gray-400 font-bold uppercase tracking-widest">Товары не найдены</p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {currentProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
              
              <Pagination 
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
              />
            </>
          )}
        </div>
      </div>
    </main>
  );
}

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <Suspense fallback={<div className="p-10 text-center uppercase font-bold text-gray-400">Загрузка...</div>}>
         <ProductsContent />
      </Suspense>
    </div>
  );
}
