import Link from 'next/link';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  return (
    <header className="w-full bg-white font-sans">
      {/* Top Contact Bar */}
      <div className="border-b border-gray-100 bg-white py-2">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-[10px] sm:text-xs text-gray-500 font-medium tracking-tight">
            <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            г. АЛМАТЫ, мкр. Баянаул дом 59, Помещение 10 (рядом Car City)
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-[#A12020] text-white p-1.5 rounded-full">
              <svg className="h-3 w-3" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.025 3.207l-.694 2.154 2.227-.64c.895.495 2.01.884 3.21.884 3.181 0 5.767-2.586 5.768-5.766 0-3.18-2.587-5.765-5.768-5.765zm3.434 8.169c-.147.414-.73.743-1.01.785-.279.043-.637.072-1.897-.424-1.512-.596-2.484-2.126-2.558-2.224-.076-.1-.611-.813-.611-1.549 0-.736.385-1.097.521-1.242.136-.145.297-.182.396-.182s.199 0 .285.005c.093.004.218-.035.342.261.124.296.423 1.029.46 1.104.037.075.062.162.012.262-.05.1-.074.162-.15.25l-.225.26c-.075.087-.154.182-.066.333.088.15.39.644.836 1.041.576.513 1.062.671 1.213.745.15.074.238.062.326-.04.088-.101.373-.434.472-.582.099-.148.199-.124.333-.075.136.05.861.405 1.01.48.148.075.247.112.285.174.038.063.038.361-.109.775z"/>
              </svg>
            </div>
            <a href="tel:+77478080808" className="text-[10px] sm:text-sm font-bold text-gray-900">+7 (747) 808 08 08</a>
          </div>
        </div>
      </div>

      {/* Main Bar */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-6 sm:px-6 lg:px-8">
        <Link href="/" className="flex flex-col">
          <span className="text-3xl font-black tracking-tight text-gray-900 leading-none">SMART ZONE</span>
          <span className="text-sm font-bold tracking-[0.2em] text-[#A12020] mt-1">AUTO PARTS</span>
        </Link>

        {/* Search */}
        <div className="hidden lg:flex flex-1 items-center justify-center px-12">
          <div className="w-full max-w-2xl flex">
            <input 
              type="text" 
              placeholder="Поиск по наименованию или SKU..." 
              className="flex-1 bg-[#F2F2F2] border-0 py-3 px-6 rounded-l-md text-sm focus:ring-0 focus:outline-none placeholder:text-gray-400"
            />
            <button className="bg-[#333333] px-6 rounded-r-md text-white hover:bg-black transition-colors">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu and other icons can go here */}
        <div className="flex items-center gap-6">
          <div className="hidden md:flex gap-8 text-xs font-black uppercase tracking-wider text-gray-900">
            <Link href="/" className="hover:text-[#A12020] transition-colors">ГЛАВНАЯ</Link>
            <Link href="/products" className="hover:text-[#A12020] transition-colors">КАТАЛОГ</Link>
            <Link href="/wholesale" className="hover:text-[#A12020] transition-colors">ОПТОВИКАМ</Link>
            <Link href="/contacts" className="hover:text-[#A12020] transition-colors">КОНТАКТЫ</Link>
          </div>
          <CartDrawer />
        </div>
      </div>
    </header>
  );
}
