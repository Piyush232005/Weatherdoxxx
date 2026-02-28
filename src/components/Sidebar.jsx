import React, { useState, useEffect } from 'react';
import { Clock, Calendar } from 'lucide-react';

const Sidebar = () => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      // second: '2-digit', // Optional: less distraction in sidebar
      hour12: true,
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  const thoughts = [
    "Wherever you go, no matter what the weather, always bring your own sunshine.",
    "Keep your face always toward the sunshine—and shadows will fall behind you.",
    "A cloudy day is no match for a sunny disposition.",
    "The sun always shines above the clouds.",
    "Every day is a fresh start.",
    "Positive anything is better than negative nothing.",
    "Believe you can and you're halfway there."
  ];

  const [thought, setThought] = useState("");

  useEffect(() => {
    // Pick a thought based on the day of the month to be consistent for the day
    const dayOfYear = Math.floor((new Date() - new Date(new Date().getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    setThought(thoughts[dayOfYear % thoughts.length]);
  }, []);

  return (
    <aside className="hidden lg:flex flex-col w-80 h-full min-h-screen bg-black/20 backdrop-blur-md border-r border-white/10 text-white p-8 fixed left-0 top-0 z-50 shadow-2xl transition-all duration-300">
      <div className="mb-12">
        <h1 className="text-3xl font-black tracking-tight flex items-center gap-2">
          <span className="text-4xl">🌤️</span> 
          <span>Weather<span className="font-light opacity-70">App</span></span>
        </h1>
      </div>

      <div className="flex flex-col gap-8 mt-10">
        {/* Time Widget */}
        <div className="flex flex-col">
            <div className="flex items-center gap-2 text-white/60 mb-2 uppercase tracking-widest text-xs font-semibold">
                <Clock className="w-4 h-4" /> Current Time
            </div>
            <div className="text-6xl font-black tracking-tighter drop-shadow-md">
                {formatTime(time)}
            </div>
        </div>

        {/* Date Widget */}
        <div className="flex flex-col">
             <div className="flex items-center gap-2 text-white/60 mb-2 uppercase tracking-widest text-xs font-semibold">
                <Calendar className="w-4 h-4" /> Today
            </div>
            <div className="text-2xl font-light leading-relaxed opacity-90">
                {formatDate(time)}
            </div>
        </div>
      </div>

      <div className="mt-auto">
        <div className="p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-md shadow-inner">
            <div className="text-[10px] uppercase tracking-widest text-white/50 mb-2 font-bold">Thought of the Day</div>
            <p className="text-sm text-white/90 italic leading-relaxed font-serif">
                "{thought}"
            </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
