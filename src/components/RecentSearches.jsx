import React from 'react';
import { Button } from "@/components/ui/button";
import { History, X } from "lucide-react";

const RecentSearches = ({ searches, onSelect, onClear }) => {
  if (!searches || searches.length === 0) return null;

  return (
    <div className="w-full max-w-lg mt-4 animate-in slide-in-from-bottom-2 fade-in duration-500">
      <div className="flex items-center justify-between mb-2 px-2">
        <span className="text-xs font-semibold text-white/70 uppercase tracking-widest flex items-center gap-1">
          <History className="h-3 w-3" /> Recent Searches
        </span>
        <button 
          onClick={onClear}
          className="text-[10px] text-white/50 hover:text-white hover:underline transition-colors cursor-pointer"
        >
          Clear History
        </button>
      </div>
      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
        {searches.map((city, index) => (
          <Button
            key={`${city}-${index}`}
            variant="secondary"
            size="sm"
            onClick={() => onSelect(city)}
            className="bg-white/10 hover:bg-white/20 text-white border border-white/10 backdrop-blur-sm transition-all duration-300 rounded-full px-4"
          >
            {city}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default RecentSearches;
