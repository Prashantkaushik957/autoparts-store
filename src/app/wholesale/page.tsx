'use client';

import React, { useState } from 'react';
import { Building2, User, Mail, Phone, FileText, Send, CheckCircle2 } from 'lucide-react';

export default function WholesalePage() {
  const [formData, setFormData] = useState({
    companyName: '',
    bin: '',
    contactPerson: '',
    email: '',
    phone: '',
    documentUrl: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const res = await fetch('/api/wholesale', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        setStatus('success');
        setFormData({
          companyName: '',
          bin: '',
          contactPerson: '',
          email: '',
          phone: '',
          documentUrl: '',
        });
      } else {
        setStatus('error');
      }
    } catch (err) {
      setStatus('error');
    }
  };

  if (status === 'success') {
    return (
      <main className="flex-grow flex items-center justify-center p-4 min-h-[60vh]">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Заявка отправлена!</h1>
          <p className="text-gray-600 mb-8 leading-relaxed">
            Ваша заявка на оптовый аккаунт успешно получена. Наш менеджер свяжется с вами в ближайшее время для подтверждения данных.
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-[#1a365d] text-white py-4 rounded-xl font-bold hover:bg-[#152a4a] transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-blue-900/10"
          >
            ВЕРНУТЬСЯ НА ГЛАВНУЮ
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-grow py-12 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Стать Оптовым Партнером</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Заполните форму ниже, чтобы получить доступ к специальным ценам и условиям для B2B клиентов.
          </p>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="flex flex-col md:flex-row">
            {/* Sidebar Info */}
            <div className="md:w-1/3 bg-[#1a365d] p-8 text-white flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold mb-6">Почему мы?</h3>
                <ul className="space-y-4 text-blue-100 text-sm">
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Специальные оптовые цены
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Личный кабинет менеджера
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Приоритетная доставка
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
                    Отсрочка платежа
                  </li>
                </ul>
              </div>
              <div className="mt-12 p-4 bg-white/10 rounded-2xl border border-white/20">
                <p className="text-xs text-blue-200 uppercase tracking-wider mb-2 font-semibold">Нужна помощь?</p>
                <p className="text-lg font-bold">+7 (707) 123-4567</p>
              </div>
            </div>

            {/* Form Section */}
            <div className="md:w-2/3 p-8 lg:p-12">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Название компании</label>
                    <div className="relative">
                      <Building2 className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        required
                        type="text"
                        placeholder="ТОО 'АвтоМир'"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">БИН / ИИН</label>
                    <div className="relative">
                      <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        required
                        type="text"
                        placeholder="123456789012"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                        value={formData.bin}
                        onChange={(e) => setFormData({ ...formData, bin: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Контактное лицо</label>
                  <div className="relative">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      required
                      type="text"
                      placeholder="Иван Иванов"
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                      value={formData.contactPerson}
                      onChange={(e) => setFormData({ ...formData, contactPerson: e.target.value })}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Email</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        required
                        type="email"
                        placeholder="example@mail.kz"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Телефон</label>
                    <div className="relative">
                      <Phone className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        required
                        type="tel"
                        placeholder="+7 (777) 000-00-00"
                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-2 px-1">Ссылка на документы (облако)</label>
                  <div className="relative">
                    <FileText className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="url"
                      placeholder="https://drive.google.com/..."
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 border-none rounded-2xl focus:ring-2 focus:ring-blue-500 transition-all font-medium"
                      value={formData.documentUrl}
                      onChange={(e) => setFormData({ ...formData, documentUrl: e.target.value })}
                    />
                  </div>
                  <p className="mt-2 text-xs text-gray-400 italic">Прикрепите ссылку на учредительные документы (Устав, Свидетельство о регистрации)</p>
                </div>

                <button
                  disabled={status === 'loading'}
                  type="submit"
                  className="w-full bg-[#1a365d] text-white py-5 rounded-2xl font-black text-lg tracking-widest hover:bg-[#152a4a] transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 flex items-center justify-center gap-3 shadow-xl shadow-blue-900/10 uppercase"
                >
                  {status === 'loading' ? (
                    <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      ОТПРАВИТЬ ЗАЯВКУ
                      <Send className="w-5 h-5" />
                    </>
                  )}
                </button>

                {status === 'error' && (
                  <p className="text-red-500 text-center text-sm font-semibold">Произошла ошибка. Попробуйте снова или свяжитесь с нами.</p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
