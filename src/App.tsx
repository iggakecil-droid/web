import React, { useState } from 'react';
import Navbar from './components/Navbar';
import SearchHero from './components/SearchHero';
import CourseCard from './components/CourseCard';
import { smartSearch } from './lib/gemini';
import { Sparkles, ArrowRight, Filter, Rocket } from 'lucide-react';

// Mock Data
const MOCK_COURSES = [
  {
    id: '1',
    judul: 'Web Development (React & Node.js)',
    deskripsi: 'Belajar membuat aplikasi web modern dari nol. Cocok untuk mahasiswa TI UIN Alauddin.',
    harga: 250000,
    kategori: 'Coding',
    lokasi: 'Samata (Offline) / Online',
    image_url: 'https://picsum.photos/seed/coding1/600/400',
    mentor: {
      nama: 'Ahmad Syarif',
      avatar_url: 'https://picsum.photos/seed/mentor1/100/100',
      whatsapp: '6281234567890'
    },
    rating: 4.8,
    numReviews: 12
  },
  {
    id: '2',
    judul: 'Desain Grafis dengan Canva & Figma',
    deskripsi: 'Kursus kilat desain grafis untuk kebutuhan organisasi atau bisnis. Praktis & langsung bisa.',
    harga: 150000,
    kategori: 'Desain',
    lokasi: 'Makassar (Offline)',
    image_url: 'https://picsum.photos/seed/design1/600/400',
    mentor: {
      nama: 'Siti Aminah',
      avatar_url: 'https://picsum.photos/seed/mentor2/100/100',
      whatsapp: '6289876543210'
    },
    rating: 4.5,
    numReviews: 8
  },
  {
    id: '3',
    judul: 'Bahasa Inggris (TOEFL Preparation)',
    deskripsi: 'Persiapkan skor TOEFL kamu untuk beasiswa atau syarat kelulusan.',
    harga: 300000,
    kategori: 'Bahasa',
    lokasi: 'Online',
    image_url: 'https://picsum.photos/seed/english1/600/400',
    mentor: {
      nama: 'Dr. Yusuf',
      avatar_url: 'https://picsum.photos/seed/mentor3/100/100',
      whatsapp: '6281122334455'
    },
    rating: 5.0,
    numReviews: 24
  }
];

export default function App() {
  const [courses, setCourses] = useState(MOCK_COURSES);
  const [isLoading, setIsLoading] = useState(false);
  const [aiAnalysis, setAiAnalysis] = useState<any>(null);

  const handleSearch = async (query: string, location: string) => {
    setIsLoading(true);
    console.log("Searching for:", query, "@", location);
    
    // Simulate AI Smart Search
    if (query.length > 3) {
      try {
        const analysis = await smartSearch(query);
        setAiAnalysis(analysis);
      } catch (e) {
        console.error("AI Analysis error:", e);
      }
    } else {
      setAiAnalysis(null);
    }

    // Filter logic (simplistic for demo)
    const filtered = MOCK_COURSES.filter(c => {
      const matchQuery = c.judul.toLowerCase().includes(query.toLowerCase()) || 
                         c.kategori.toLowerCase().includes(query.toLowerCase());
      const matchLoc = location === "" || c.lokasi.toLowerCase().includes(location.toLowerCase());
      return matchQuery && matchLoc;
    });

    // Simulate network delay
    setTimeout(() => {
      setCourses(filtered);
      setIsLoading(false);
    }, 500);
  };

  return (
    <div className="min-h-screen bg-[#F9FAFB]">
      <Navbar />
      
      <main>
        <SearchHero onSearch={handleSearch} />

        {/* Results Section */}
        <section className="max-w-7xl mx-auto px-6 sm:px-12 lg:px-24 py-16">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10 gap-4">
            <div>
              <h2 className="text-3xl font-sans font-extrabold text-gray-900 tracking-tight">
                Daftar Mentor Tersedia
              </h2>
              {aiAnalysis && (
                <div className="mt-2 flex items-center gap-2 text-purple-600 bg-purple-50 px-3 py-1 rounded-full w-fit border border-purple-100">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-sm font-medium">Smart Filter: {aiAnalysis.category || aiAnalysis.keyTerms?.[0] || "Aktif"}</span>
                </div>
              )}
            </div>
            
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-200 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-colors w-fit">
              <Filter className="w-4 h-4" />
              Filter Lanjutan
            </button>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-12 h-12 border-4 border-purple-100 border-t-purple-600 rounded-full animate-spin"></div>
              <p className="text-gray-400 font-medium">Mencari mentor terbaik untukmu...</p>
            </div>
          ) : courses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {courses.map(course => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-3xl border border-dashed border-gray-200">
              <p className="text-gray-400 text-lg">Maaf, mentor yang kamu cari belum tersedia.</p>
              <button 
                onClick={() => setCourses(MOCK_COURSES)}
                className="mt-4 text-[#6A0DAD] font-bold hover:underline"
              >
                Lihat Semua Mentor
              </button>
            </div>
          )}
        </section>

        {/* Call to Action */}
        <section className="bg-[#6A0DAD] py-20 px-6 sm:px-12 lg:px-24 relative overflow-hidden">
          {/* Decorative background circle */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white/5 rounded-full blur-3xl"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <h2 className="text-4xl font-sans font-bold text-white mb-6">Punya Keahlian yang Ingin Dibagikan?</h2>
            <p className="text-purple-100 mb-10 text-lg max-w-2xl mx-auto leading-relaxed">Bergabunglah sebagai mentor di Ritual dan bantu teman-teman sekitarmu berkembang sambil menambah penghasilan tambahan.</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-10 py-4 bg-white text-[#6A0DAD] font-bold rounded-xl hover:bg-purple-50 transition-all flex items-center justify-center gap-2 group shadow-xl">
                Daftar Mentor <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-10 py-4 border border-purple-300 text-white font-bold rounded-xl hover:bg-white/10 transition-all">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white py-12 px-6 sm:px-12 lg:px-24 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="bg-[#6A0DAD]/10 p-2 rounded-lg">
              <Rocket className="text-[#6A0DAD] w-5 h-5" />
            </div>
            <span className="text-xl font-sans font-black tracking-tighter text-[#6A0DAD]">RITUAL</span>
          </div>
          <p className="text-gray-400 text-sm max-w-sm md:mx-0 mx-auto">© 2026 Ritual Platform. Dibuat dengan penuh dedikasi untuk ekosistem pendidikan di Sulawesi Selatan.</p>
          <div className="flex gap-6">
            {['Instagram', 'Twitter', 'LinkedIn'].map(social => (
              <a key={social} href="#" className="text-gray-400 hover:text-[#6A0DAD] transition-all hover:scale-110">
                {social}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
