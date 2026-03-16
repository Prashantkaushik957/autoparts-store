'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

interface Vehicle {
  id: string;
  make: string;
  model: string;
  startYear: number;
  endYear: number;
}

export default function Sidebar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [makes, setMakes] = useState<string[]>([]);
  const [models, setModels] = useState<string[]>([]);
  const [years, setYears] = useState<number[]>([]);

  const [selectedMake, setSelectedMake] = useState(searchParams.get('make') || '');
  const [selectedModel, setSelectedModel] = useState(searchParams.get('model') || '');
  const [selectedYear, setSelectedYear] = useState(searchParams.get('year') || '');

  useEffect(() => {
    async function fetchVehicles() {
      try {
        const res = await fetch('/api/vehicles');
        const data = await res.json();
        setVehicles(data);

        const uniqueMakes = Array.from(new Set(data.map((v: any) => v.make))).sort() as string[];
        setMakes(uniqueMakes);
      } catch (e) {
        console.error("Failed to fetch vehicles", e);
      }
    }
    fetchVehicles();
  }, []);

  useEffect(() => {
    if (selectedMake) {
      const filteredModels = Array.from(
        new Set(vehicles.filter(v => v.make === selectedMake).map(v => v.model))
      ).sort() as string[];
      setModels(filteredModels);
    } else {
      setModels([]);
    }
  }, [selectedMake, vehicles]);

  useEffect(() => {
    if (selectedMake && selectedModel) {
      const vehicle = vehicles.find(v => v.make === selectedMake && v.model === selectedModel);
      if (vehicle) {
        const yearRange = [];
        for (let y = vehicle.startYear; y <= vehicle.endYear; y++) {
          yearRange.push(y);
        }
        setYears(yearRange.reverse());
      }
    } else {
      setYears([]);
    }
  }, [selectedMake, selectedModel, vehicles]);

  const handleApply = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (selectedMake) params.set('make', selectedMake); else params.delete('make');
    if (selectedModel) params.set('model', selectedModel); else params.delete('model');
    if (selectedYear) params.set('year', selectedYear); else params.delete('year');
    router.push(`/products?${params.toString()}`);
  };

  const clearFilters = () => {
    setSelectedMake('');
    setSelectedModel('');
    setSelectedYear('');
    router.push('/products');
  };

  return (
    <div className="w-full lg:w-64 flex-shrink-0 font-sans">
      <div className="border-b-2 border-[#333333] pb-2 mb-6">
        <h2 className="text-2xl font-black text-[#333333] uppercase">ФИЛЬТР</h2>
      </div>

      <div className="space-y-8">
        {/* Make Section */}
        <div>
          <h3 className="text-sm font-bold text-gray-900 uppercase mb-4 border-l-4 border-[#A12020] pl-3">Марка</h3>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {makes.map(make => (
              <label key={make} className="flex items-center gap-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  checked={selectedMake === make}
                  onChange={() => {
                    const newMake = selectedMake === make ? '' : make;
                    setSelectedMake(newMake);
                    setSelectedModel('');
                    setSelectedYear('');
                  }}
                  className="rounded border-gray-300 text-[#A12020] focus:ring-[#A12020]"
                />
                <span className={`text-sm tracking-tight transition-colors ${selectedMake === make ? 'text-[#A12020] font-bold' : 'text-gray-600 group-hover:text-black'}`}>
                  {make}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Model Section */}
        <div className={!selectedMake ? 'opacity-30 pointer-events-none' : ''}>
          <h3 className="text-sm font-bold text-gray-900 uppercase mb-4 border-l-4 border-[#A12020] pl-3">Модель</h3>
          <select 
            value={selectedModel}
            onChange={(e) => { setSelectedModel(e.target.value); setSelectedYear(''); }}
            className="w-full border-gray-200 text-sm focus:ring-[#A12020] focus:border-[#A12020] py-2"
          >
            <option value="">Все модели</option>
            {models.map(model => <option key={model} value={model}>{model}</option>)}
          </select>
        </div>

        {/* Year Section */}
        <div className={!selectedModel ? 'opacity-30 pointer-events-none' : ''}>
          <h3 className="text-sm font-bold text-gray-900 uppercase mb-4 border-l-4 border-[#A12020] pl-3">Год</h3>
          <select 
            value={selectedYear}
            onChange={(e) => setSelectedYear(e.target.value)}
            className="w-full border-gray-200 text-sm focus:ring-[#A12020] focus:border-[#A12020] py-2"
          >
            <option value="">Все годы</option>
            {years.map(year => <option key={year} value={year}>{year}</option>)}
          </select>
        </div>

        <div className="pt-4 space-y-3">
          <button 
            onClick={handleApply}
            className="w-full bg-[#A12020] py-3 text-white text-xs font-black uppercase tracking-widest hover:bg-black transition-colors"
          >
            ПОКАЗАТЬ
          </button>
          <button 
            onClick={clearFilters}
            className="w-full bg-white border border-gray-200 py-3 text-gray-400 text-[10px] font-bold uppercase tracking-widest hover:text-black hover:border-black transition-all"
          >
            СБРОСИТЬ
          </button>
        </div>
      </div>
    </div>
  );
}
