import React, { useState } from 'react';
import { Sparkles, X } from 'lucide-react';

export const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryItems = [
    { title: "Annual Science Exhibition 2026", category: "Academics", image: "https://images.unsplash.com/photo-1564979291001-d68a96434444?w=800" },
    { title: "Robotics & AI Coding Workshop", category: "Technology", image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=800" },
    { title: "Inter-School Football Championship", category: "Sports", image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800" },
    { title: "Classical Music & Dance Recital", category: "Culture", image: "https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=800" },
    { title: "Graduation & Awards Ceremony", category: "Events", image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800" },
    { title: "Advanced Chemistry Laboratory", category: "Facilities", image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=800" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Campus Gallery</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Moments of Joy, Learning & Triumph</h2>
        <p className="text-sm text-slate-300">
          A visual glimpse into daily life, celebrations, and achievements at DiziMedia School.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {galleryItems.map((item, idx) => (
          <div
            key={idx}
            onClick={() => setSelectedImage(item.image)}
            className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group cursor-pointer relative hover:border-amber-500/50 transition-all shadow-lg"
          >
            <div className="h-64 overflow-hidden relative">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent flex flex-col justify-end p-6">
                <span className="text-xs font-bold text-amber-400 mb-1">{item.category}</span>
                <h3 className="text-white font-bold text-base">{item.title}</h3>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedImage && (
        <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative max-w-4xl w-full bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden p-2">
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-10 bg-slate-950/80 hover:bg-slate-950 text-white p-2 rounded-full border border-slate-700"
            >
              <X className="w-5 h-5" />
            </button>
            <img src={selectedImage} alt="Expanded view" className="w-full max-h-[80vh] object-contain rounded-2xl" />
          </div>
        </div>
      )}
    </div>
  );
};
