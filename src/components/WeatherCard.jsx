import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Cloud, Droplets, Wind, Thermometer } from "lucide-react"

const WeatherCard = ({ weather }) => {
  const dateBuilder = (d) => {
    let options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    return d.toLocaleDateString('en-US', options);
  };

  if (!weather || !weather.main) return null;

  return (
    <Card className="w-full bg-white/10 backdrop-blur-xl border-white/20 text-white shadow-2xl overflow-hidden mb-6 hover:bg-white/15 transition-colors duration-300">
      <CardHeader className="text-center pb-2 pt-6">
        <CardTitle className="text-4xl font-bold drop-shadow-md tracking-tight">
          {weather.name}, <span className="text-2xl font-light opacity-80">{weather.sys.country}</span>
        </CardTitle>
        <p className="text-lg font-light italic text-white/80 mt-1">
          {dateBuilder(new Date())}
        </p>
      </CardHeader>
      <CardContent className="flex flex-col items-center justify-center py-8">
        <div className="relative flex flex-col items-center">
          <span className="text-[8rem] leading-none font-black drop-shadow-xl tracking-tighter bg-gradient-to-b from-white to-white/60 bg-clip-text text-transparent">
            {Math.round(weather.main.temp)}°
          </span>
          <div className="text-3xl font-medium mt-4 uppercase tracking-widest text-white/90 drop-shadow-md flex items-center gap-2">
            {weather.weather[0].main}
          </div>
          <p className="text-sm font-light opacity-70 mt-1 capitalize">
            {weather.weather[0].description}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};

export default WeatherCard;
