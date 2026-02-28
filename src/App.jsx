import React, { useState, useEffect } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import WeatherDetails from './components/WeatherDetails';
import DigitalClock from './components/DigitalClock';
import RecentSearches from './components/RecentSearches';
import { fetchWeather } from './api/weatherService';

import Sidebar from './components/Sidebar';

const App = () => {
    // ... (state and effects remain the same)
    const [weather, setWeather] = useState({});
    const [error, setError] = useState('');
    const [bgImage, setBgImage] = useState('https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=2070&auto=format&fit=crop'); // Default nature
    const [localTime, setLocalTime] = useState('');
    const [searches, setSearches] = useState([]);

    // Load searches from localStorage on mount
    useEffect(() => {
        const savedSearches = JSON.parse(localStorage.getItem('recentSearches')) || [];
        setSearches(savedSearches);
    }, []);

    const saveSearch = (city) => {
        let updatedSearches = [city, ...searches.filter(s => s !== city)].slice(0, 5);
        setSearches(updatedSearches);
        localStorage.setItem('recentSearches', JSON.stringify(updatedSearches));
    };

    const clearHistory = () => {
        setSearches([]);
        localStorage.removeItem('recentSearches');
    };

    // Dynamic Background Mapping
    const getBackgroundImage = (weatherMain) => {
        const backgrounds = {
            Clear: 'https://images.unsplash.com/photo-1601297183305-6df142704ea2?q=80&w=1974&auto=format&fit=crop', // Sunny/Clear
            Clouds: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?q=80&w=1951&auto=format&fit=crop', // Cloudy
            Rain: 'https://images.unsplash.com/photo-1519692933481-e162a57d6721?q=80&w=2070&auto=format&fit=crop', // Rain
            Drizzle: 'https://images.unsplash.com/photo-1556485689-33e55ab56127?q=80&w=2070&auto=format&fit=crop', // Drizzle
            Thunderstorm: 'https://images.unsplash.com/photo-1605727216801-e27ce1d0cc28?q=80&w=2071&auto=format&fit=crop', // Storm
            Snow: 'https://images.unsplash.com/photo-1478265409131-1f65c88f965c?q=80&w=2070&auto=format&fit=crop', // Snow
            Mist: 'https://images.unsplash.com/photo-1485236715568-ddc5ee6ca227?q=80&w=1974&auto=format&fit=crop', // Mist/Fog
            Haze: 'https://images.unsplash.com/photo-1522441815192-d9f04eb0615c?q=80&w=2127&auto=format&fit=crop', // Haze
        };
        return backgrounds[weatherMain] || 'https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?q=80&w=2070&auto=format&fit=crop'; // Fallback
    };

    // Timezone Clock
    useEffect(() => {
        if (weather.timezone) {
            const interval = setInterval(() => {
                const now = new Date();
                // weather.timezone is offset in seconds from UTC. 
                // We create a Date object that represents the target time as if it were UTC.
                const targetTime = new Date(now.getTime() + (weather.timezone * 1000));
                
                const options = { 
                    weekday: 'short', 
                    year: 'numeric', 
                    month: 'short', 
                    day: 'numeric',
                    hour: '2-digit', 
                    minute: '2-digit', 
                    second: '2-digit',
                    timeZone: 'UTC' // We force UTC because targetTime is already shifted
                };
                setLocalTime(new Intl.DateTimeFormat('en-US', options).format(targetTime));
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [weather.timezone]);

    // Geolocation on Startup
    useEffect(() => {
        if (navigator.geolocation && searches.length === 0) {
            navigator.geolocation.getCurrentPosition((position) => {
                const { latitude, longitude } = position.coords;
                fetch(`${import.meta.env.VITE_BASE_URL || "https://api.openweathermap.org/data/2.5/"}weather?lat=${latitude}&lon=${longitude}&units=metric&APPID=${import.meta.env.VITE_WEATHER_API_KEY}`)
                    .then(res => res.json())
                    .then(result => {
                        setWeather(result);
                        setBgImage(getBackgroundImage(result.weather[0].main));
                    })
                    .catch(err => console.error("Geo fetch error:", err));
            });
        }
    }, []);

    const handleSearch = async (city) => {
        try {
            const data = await fetchWeather(city);
            setWeather(data);
            setBgImage(getBackgroundImage(data.weather[0].main));
            setError('');
            saveSearch(data.name); 
        } catch (err) {
            setWeather({});
            setError('City not found. Please try again.');
        }
    };

    return (
        <div 
            className="min-h-screen w-full flex transition-all duration-1000 ease-in-out bg-cover bg-center bg-no-repeat relative overflow-hidden"
            style={{ backgroundImage: `url(${bgImage})` }}
        >
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] z-0 transition-opacity duration-500"></div>
            
            <Sidebar />

            <div className="flex-1 w-full min-h-screen relative z-10 flex flex-col items-center justify-center p-4 lg:p-12 lg:ml-80 transition-all duration-300">
                <main className="w-full max-w-4xl flex flex-col items-center gap-6">
                    
                    {/* Header only visible on mobile since Sidebar covers logo on desktop */}
                    <header className="w-full flex justify-center items-center mb-6 lg:hidden">
                        <h1 className="text-4xl font-black text-white drop-shadow-2xl tracking-tighter">
                            Weather<span className="font-light opacity-80">App</span>
                        </h1>
                    </header>
                    
                    {/* Desktop Spacer for alignment */}
                    <div className="hidden lg:block h-10"></div>

                    <div className="w-full max-w-lg flex flex-col items-center">
                        <SearchBar onSearch={handleSearch} />
                        <RecentSearches searches={searches} onSelect={handleSearch} onClear={clearHistory} />
                    </div>
                    
                    {error && (
                        <div className="bg-red-500/90 text-white px-6 py-3 rounded-xl text-center backdrop-blur-md shadow-2xl animate-bounce mt-4 text-lg font-medium">
                            {error}
                        </div>
                    )}
                    
                    {typeof weather.main !== 'undefined' ? (
                        <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 mt-4 animate-in run-in zoom-in duration-500 items-start">
                             {/* Left Column: Local Time & Main Card */}
                            <div className="flex flex-col items-center justify-center w-full">
                                {localTime && (
                                   <div className="mb-6 animate-in slide-in-from-top-4 fade-in duration-700">
                                       <span className="text-white/95 font-mono text-sm md:text-base bg-white/10 px-6 py-2 rounded-full backdrop-blur-xl border border-white/20 shadow-2xl flex items-center gap-2">
                                           <span>📍</span> 
                                           <span className="font-bold">{weather.name}</span>
                                           <span className="opacity-60">|</span>
                                           <span>{localTime}</span>
                                       </span>
                                   </div> 
                                )}
                                <WeatherCard weather={weather} />
                            </div>
                            
                            {/* Right Column: Details Grid */}
                            <div className="flex items-center justify-center w-full h-full pt-2">
                                 <WeatherDetails weather={weather} />
                            </div>
                        </div>
                    ) : (
                        <div className="mt-12 w-full flex justify-center">
                            <DigitalClock />
                        </div>
                    )}
                    
                    <footer className="mt-auto pt-10 text-white/40 text-[10px] md:text-xs font-light tracking-widest uppercase text-center lg:text-left w-full">
                        Made with ❤️ by Piyush
                    </footer>
                </main>
            </div>
        </div>
    );
};

export default App;