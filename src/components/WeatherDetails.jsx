import React from 'react';
import { Card, CardContent } from "@/components/ui/card"
import { Cloud, Droplets, Wind, Thermometer, Gauge } from "lucide-react"

const WeatherDetails = ({ weather }) => {
  if (!weather || !weather.main) return null;

  const details = [
    {
      label: "Feels Like",
      value: `${Math.round(weather.main.feels_like)}°C`,
      icon: <Thermometer className="h-6 w-6" />,
    },
    {
      label: "Humidity",
      value: `${weather.main.humidity}%`,
      icon: <Droplets className="h-6 w-6" />,
    },
    {
      label: "Wind",
      value: `${weather.wind.speed} m/s`,
      icon: <Wind className="h-6 w-6" />,
    },
    {
      label: "Pressure",
      value: `${weather.main.pressure} hPa`,
      icon: <Gauge className="h-6 w-6" />,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-4 w-full h-full content-center">
      {details.map((item, index) => (
        <Card key={index} className="bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20 transition-all duration-300 transform hover:-translate-y-1 shadow-lg group aspect-square flex flex-col justify-center">
          <CardContent className="flex flex-col items-center justify-center p-2">
            <div className="mb-2 p-3 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors">
                {React.cloneElement(item.icon, { className: "h-8 w-8 text-white/90" })}
            </div>
            <span className="text-[10px] md:text-xs font-medium text-white/60 uppercase tracking-wider mb-1">{item.label}</span>
            <span className="text-xl md:text-2xl font-bold drop-shadow-sm">{item.value}</span>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default WeatherDetails;
