import React from 'react';
import { Star, MapPin, ExternalLink, MessageCircle } from 'lucide-react';

interface CourseCardProps {
  key?: string | number;
  course: {
    id: string;
    judul: string;
    deskripsi: string;
    harga: number;
    kategori: string;
    lokasi: string;
    image_url: string;
    mentor: {
      nama: string;
      avatar_url: string;
      whatsapp: string;
    };
    rating: number;
    numReviews: number;
  };
}

export default function CourseCard({ course }: CourseCardProps) {
  const [lastClick, setLastClick] = React.useState(0);

  const handleWhatsApp = () => {
    const now = Date.now();
    if (now - lastClick < 3000) {
      alert("Tunggu sebentar sebelum menghubungi mentor lagi.");
      return;
    }
    setLastClick(now);
    
    const message = encodeURIComponent(`Halo, saya tertarik dengan kursus "${course.judul}" di Ritual. Bisa tanya detailnya?`);
    window.open(`https://wa.me/${course.mentor.whatsapp}?text=${message}`, '_blank');
  };

  return (
    <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-purple-900/10 group">
      {/* Image Header */}
      <div className="relative h-48 w-full overflow-hidden">
        <img 
          src={course.image_url || `https://picsum.photos/seed/${course.id}/400/300`} 
          alt={course.judul}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-[#6A0DAD] text-xs font-bold rounded-full uppercase tracking-wider">
            {course.kategori}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-4 h-4 ${i < Math.floor(course.rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-200'}`} 
            />
          ))}
          <span className="text-sm text-gray-400 ml-2">({course.numReviews})</span>
        </div>

        <h3 className="text-xl font-sans font-bold text-gray-900 mb-2 line-clamp-1 group-hover:text-[#6A0DAD] transition-colors">
          {course.judul}
        </h3>
        
        <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
          {course.deskripsi}
        </p>

        <div className="flex items-center text-sm text-gray-400 mb-8 font-sans">
          <MapPin className="w-4 h-4 mr-2 shrink-0" />
          {course.lokasi}
        </div>

        {/* Footer Area */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-4">
            <img 
              src={course.mentor.avatar_url || `https://picsum.photos/seed/${course.mentor.nama}/100/100`} 
              alt={course.mentor.nama}
              className="w-8 h-8 rounded-full border border-purple-100"
              referrerPolicy="no-referrer"
            />
            <span className="text-sm font-medium text-gray-700">{course.mentor.nama}</span>
          </div>
          <div className="text-right">
            <span className="block text-xs uppercase text-gray-400 font-bold">Mulai dari</span>
            <span className="text-lg font-sans font-extrabold text-[#6A0DAD]">
              {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(course.harga)}
            </span>
          </div>
        </div>

        {/* Action Button */}
        <button 
          onClick={handleWhatsApp}
          className="w-full mt-6 py-3 bg-[#F9FAFB] hover:bg-purple-50 text-gray-700 hover:text-[#6A0DAD] font-medium rounded-xl transition-all flex items-center justify-center gap-2 border border-gray-100 hover:border-purple-100"
        >
          <MessageCircle className="w-5 h-5" />
          Hubungi Mentor
        </button>
      </div>
    </div>
  );
}
