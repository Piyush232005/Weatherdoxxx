import React, { useState } from 'react';
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Search } from "lucide-react"

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleSearch = () => {
    if (query.trim()) {
      onSearch(query);
      setQuery('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  return (
    <div className="flex w-full max-w-md mx-auto items-center space-x-2 mb-8 bg-white/20 backdrop-blur-md p-2 rounded-xl border border-white/30 shadow-lg transition-all focus-within:bg-white/30 focus-within:shadow-2xl focus-within:scale-[1.02]">
      <Input
        type="text"
        placeholder="Search City..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        className="border-0 bg-transparent text-white placeholder:text-white/70 focus-visible:ring-0 focus-visible:ring-offset-0 text-lg h-12"
      />
      <Button 
        onClick={handleSearch} 
        size="icon" 
        variant="ghost" 
        className="text-white hover:bg-white/20 hover:text-white rounded-lg h-10 w-10"
      >
        <Search className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default SearchBar;
