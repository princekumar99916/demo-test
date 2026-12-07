import React from 'react';
import { Calendar, Clock, MapPin, ArrowRight } from 'lucide-react';

export const Events: React.FC = () => {
  const eventsList = [
    { title: "Annual Sports Meet 2026", date: "March 25, 2026", time: "8:30 AM - 3:00 PM", location: "Main Sports Stadium", desc: "Track and field events, relay races, football finals, and march past by student houses." },
    { title: "Inter-School Science & AI Hackathon", date: "April 10, 2026", time: "9:00 AM - 2:00 PM", location: "Computer Science Innovation Lab", desc: "Young coders and innovators showcase machine learning prototypes and robotics projects." },
    { title: "Annual Cultural Fest - 'Symphony 2026'", date: "May 02, 2026", time: "5:00 PM - 9:00 PM", location: "School Open-Air Auditorium", desc: "Classical dances, theatrical plays, rock bands, and choir performances." },
    { title: "Parent-Teacher Interaction & Progress Meet", date: "May 15, 2026", time: "9:00 AM - 1:00 PM", location: "Respective Classrooms", desc: "Discussion on half-yearly learning outcomes, attendance review, and roadmap for upcoming term." }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <h1 className="text-xs font-bold text-amber-400 tracking-wider uppercase">School Events</h1>
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white">Upcoming Calendar Highlights</h2>
        <p className="text-sm text-slate-300">
          Mark your calendar for exciting co-curricular activities, academic competitions, and community gatherings.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {eventsList.map((evt, idx) => (
          <div key={idx} className="bg-slate-900 border border-slate-800 p-8 rounded-3xl space-y-4 hover:border-amber-500/40 transition-all flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 bg-amber-500/10 px-3 py-1.5 rounded-full w-fit">
                <Calendar className="w-4 h-4" /> {evt.date}
              </div>
              <h3 className="text-xl font-bold text-white">{evt.title}</h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">{evt.desc}</p>
            </div>
            <div className="pt-4 border-t border-slate-800 space-y-2 text-xs text-slate-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-amber-400" /> {evt.time}
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" /> {evt.location}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
