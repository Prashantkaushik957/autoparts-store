import Link from 'next/link';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-white font-sans text-[#333333]">
      <Navbar />
      
      {/* Hero Section - Matching szap.kz warmly lit high-contrast visual */}
      <div className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <img
            src="https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&q=80&w=2600"
            alt="Auto parts concept"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-white/40"></div>
        </div>
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-32 sm:py-48 lg:py-56">
          <div className="max-w-2xl">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-6xl mb-4 text-[#333333]">
              ВСЕ ЗАПЧАСТИ ПО КУЗОВУ В ОДНОМ МЕСТЕ
            </h1>
            <p className="text-2xl font-bold text-[#A12020] mb-6">
              Ваш автомобиль — наша забота!
            </p>
            <p className="text-base font-medium text-gray-700 leading-relaxed mb-10 max-w-lg">
              Мы предлагаем широкий выбор качественных кузовных деталей для популярных марок автомобилей. Гарантия качества и выгодные цены.
            </p>
            <Link
              href="/products"
              className="inline-block bg-[#A12020] px-10 py-4 text-sm font-bold text-white uppercase tracking-widest hover:bg-black transition-all shadow-md"
            >
              ПЕРЕЙТИ В КАТАЛОГ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Categories Section */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20">
        <h2 className="text-center text-3xl font-black mb-16 uppercase tracking-tight">
          Популярные Марки
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
          {['Toyota', 'Hyundai', 'Kia', 'Nissan', 'Lexus'].map(brand => (
            <Link 
              key={brand} 
              href={`/products?make=${brand}`}
              className="flex flex-col items-center justify-center p-10 border border-gray-100 hover:border-[#A12020] hover:shadow-lg transition-all group"
            >
              <div className="text-2xl font-black text-gray-300 group-hover:text-[#A12020] transition-colors">
                {brand.toUpperCase()}
              </div>
              <span className="mt-4 text-xs font-bold text-gray-400 group-hover:text-gray-900 uppercase tracking-widest">
                Смотреть все
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Contact Section Preview */}
      <div className="bg-[#333333] text-white py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 flex flex-col items-center text-center">
          <h2 className="text-2xl font-black mb-4 uppercase tracking-tighter">Остались вопросы?</h2>
          <p className="text-gray-400 mb-8 max-w-md">Свяжитесь с нами удобным для вас способом, и наши специалисты помогут вам с выбором.</p>
          <div className="flex gap-4">
            <a href="tel:+77478080808" className="bg-[#A12020] px-8 py-3 rounded-md font-bold hover:bg-white hover:text-[#A12020] transition-all">+7 (747) 808 08 08</a>
            <button className="border border-white/20 px-8 py-3 rounded-md font-bold hover:bg-white hover:text-black transition-all">WhatsApp</button>
          </div>
        </div>
      </div>
    </div>
  );
}
