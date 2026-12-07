import React from 'react';
import { SchoolSettings } from '../types';
import { BookOpen, Cpu, Shield, Activity, Bus, Laptop } from 'lucide-react';

interface FacilitiesProps {
  settings: SchoolSettings;
}

export const Facilities: React.FC<FacilitiesProps> = ({ settings }) => {
  const facilitiesList = [
    { title: "Smart Classrooms", desc: "Equipped with interactive digital touch boards, high-speed Wi-Fi, and ergonomic furniture.", icon: Laptop, image: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600" },
    { title: "Advanced Science Labs", desc: "Separate Physics, Chemistry, and Biology laboratories adhering to international safety standards.", icon: Cpu, image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600" },
    { title: "Digital Library & Media Center", desc: "Over 25,000 books, journals, e-reading terminals, and quiet study spaces.", icon: BookOpen, image: "https://images.unsplash.com/photo-1521587760476-6c12a4b040da?w=600" },
    { title: "Indoor & Outdoor Sports Arena", desc: "Basketball court, football turf, badminton hall, gymnastics, and professional coaching.", icon: Activity, image: "https://images.unsplash.com/photo-1576267423445-b2e0074d68a4?w=600" },
    { title: "GPS Enabled Transport", desc: "Air-conditioned school buses equipped with live GPS tracking, CCTV, and female attendants.", icon: Bus, image: "https://images.unsplash.com/photo-1557223562-6c77ef1ae210?w=600" },
    { title: "24/7 Security & Health Clinic", desc: "CCTV surveillance across campus, trained security personnel, and a fully equipped medical infirmary.", icon: Shield, image: "https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?w=600" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">Campus Infrastructure</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">World-Class Facilities for Students</h2>
        <p className="text-sm text-slate-300">
          Designed to foster creativity, physical wellness, scientific inquiry, and absolute safety.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {facilitiesList.map((fac, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden group hover:border-amber-500/50 transition-all flex flex-col">
            <div className="h-48 overflow-hidden relative">
              <img
                src={fac.image}
                alt={fac.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-slate-950/80 backdrop-blur-md text-amber-400 flex items-center justify-center border border-slate-700">
                <fac.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">{fac.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{fac.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
