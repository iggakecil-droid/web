import React, { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchHeroProps {
  onSearch: (query: string, location: string) => void;
}

export default function SearchHero({ onSearch }: SearchHeroProps) {
  const [query, setQuery] = useState('');
  const [location, setLocation] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, location);
  };

  return (
    <section className="relative bg-[#F9FAFB] py-20 px-6 sm:px-12 lg:px-24 border-b border-gray-100">
      <div className="max-w-7xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-sans font-bold text-gray-900 tracking-tight mb-6">
          Temukan Mentor <span className="text-[#6A0DAD]">Terbaik</span> <br />
          di Sekitarmu
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-sans">
          Platform "Ritual" menghubungkan peserta didik dengan mentor profesional untuk les privat online maupun offline di Makassar & Gowa.
        </p>

        {/* Search Bar Container */}
        <div className="max-w-4xl mx-auto">
          <form 
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row items-center bg-white p-2 rounded-2xl shadow-xl shadow-purple-900/5 gap-2 border border-purple-100"
          >
            {/* Search Input */}
            <div className="flex-1 flex items-center px-4 w-full border-b md:border-b-0 md:border-r border-gray-100 py-3 md:py-0">
              <Search className="text-gray-400 w-5 h-5 mr-3 shrink-0" />
              <input 
                type="text" 
                placeholder="Cari les coding, matematika, desain..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-700 placeholder:text-gray-400 font-sans"
              />
            </div>

            {/* Location Input */}
            <div className="flex-[0.6] flex items-center px-4 w-full py-3 md:py-0">
              <MapPin className="text-gray-400 w-5 h-5 mr-3 shrink-0" />
              <select 
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full bg-transparent focus:outline-none text-gray-700 font-sans cursor-pointer appearance-none"
              >
                <option value="">Semua Lokasi</option>
                <option value="Makassar">Makassar</option>
                <option value="Gowa">Gowa</option>
                <option value="Samata">Samata (Dekat UIN)</option>
                <option value="Online">Online</option>
              </select>
            </div>

            {/* Submit Button */}
            <button 
              type="submit"
              className="w-full md:w-auto px-8 py-4 bg-[#6A0DAD] hover:bg-[#5a0b94] text-white rounded-xl font-medium transition-all duration-200 transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-purple-600/20"
            >
              Cari Sekarang
            </button>
          </form>

          {/* Quick Tags */}
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <span className="text-xs font-sans font-medium text-gray-400 uppercase tracking-wider">Populer:</span>
            {['Coding', 'Bahasa Inggris', 'Matematika', 'Desain Grafis'].map((tag) => (
              <button 
                key={tag}
                type="button"
                onClick={() => setQuery(tag)}
                className="text-sm font-sans px-4 py-1.5 bg-purple-50 text-[#6A0DAD] rounded-full border border-purple-100/50 hover:bg-purple-100 transition-colors"
              >
                {tag}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
