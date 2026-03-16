'use client';

import React from 'react';
import { Mail, Phone, MapPin, Instagram, Facebook, Clock } from 'lucide-react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#1a365d] text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand and About */}
          <div className="col-span-1 md:col-span-1">
            <h2 className="text-2xl font-black tracking-tighter mb-6">SZAP.KZ</h2>
            <p className="text-blue-100/70 text-sm leading-relaxed mb-6">
              Ведущий поставщик качественных запчастей для иномарок в Казахстане. Надежность и качество проверенные временем.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-white/20 transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Навигация</h3>
            <ul className="space-y-4 text-blue-100/70 text-sm">
              <li><Link href="/products" className="hover:text-white transition-colors">Каталог товаров</Link></li>
              <li><Link href="/about" className="hover:text-white transition-colors">О компании</Link></li>
              <li><Link href="/wholesale" className="hover:text-white transition-colors">Оптовым покупателям</Link></li>
              <li><Link href="/contacts" className="hover:text-white transition-colors">Контакты</Link></li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h3 className="text-lg font-bold mb-6">Контакты</h3>
            <ul className="space-y-4 text-blue-100/70 text-sm">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-blue-400 shrink-0" />
                <span>+7 (707) 123-4567<br />+7 (747) 987-6543</span>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-blue-400 shrink-0" />
                <span>info@szap.kz</span>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-blue-400 shrink-0" />
                <span>г. Алматы, ул. Райымбека 348<br />2 этаж, офис 24</span>
              </li>
            </ul>
          </div>

          {/* Schedule */}
          <div>
            <h3 className="text-lg font-bold mb-6">График работы</h3>
            <ul className="space-y-4 text-blue-100/70 text-sm">
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                <div>
                  <p><span className="font-semibold text-white">Пн - Пт:</span> 09:00 - 18:00</p>
                  <p><span className="font-semibold text-white">Сб:</span> 10:00 - 15:00</p>
                  <p><span className="font-semibold text-white">Вс:</span> Выходной</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-blue-100/40 text-xs">
          <p>© {new Date().getFullYear()} SZAP.KZ. Все права защищены. Разработано Antigravity.</p>
        </div>
      </div>
    </footer>
  );
}
