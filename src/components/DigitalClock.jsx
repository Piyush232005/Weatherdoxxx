import React, { useState, useEffect } from 'react';

const DigitalClock = () => {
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
      second: '2-digit',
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

  return (
    <div className="flex flex-col items-center justify-center text-white p-8 rounded-3xl bg-black/20 backdrop-blur-sm border border-white/10 shadow-2xl animate-in fade-in duration-1000 mt-8">
      <div className="text-6xl md:text-8xl lg:text-9xl font-black tracking-tighter drop-shadow-2xl font-mono">
        {formatTime(time)}
      </div>
      <div className="text-xl md:text-3xl lg:text-4xl font-light mt-4 opacity-90 tracking-widest uppercase">
        {formatDate(time)}
      </div>
    </div>
  );
};

export default DigitalClock;
