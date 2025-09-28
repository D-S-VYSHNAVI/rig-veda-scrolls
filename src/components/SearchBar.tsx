import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (term: string) => void;
  totalHymns: number;
  matchingHymns: number;
}

const SearchBar = ({ searchTerm, onSearchChange, totalHymns, matchingHymns }: SearchBarProps) => {
  const [inputValue, setInputValue] = useState(searchTerm);
  const [isFocused, setIsFocused] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSearchChange(inputValue);
    }, 300);

    return () => clearTimeout(timer);
  }, [inputValue, onSearchChange]);

  const clearSearch = () => {
    setInputValue('');
    onSearchChange('');
  };

  return (
    <motion.div 
      className="relative max-w-md w-full"
      whileHover={{ scale: 1.02 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search through the ancient hymns..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`pl-10 pr-10 font-inter transition-all duration-300 ${
            isFocused ? 'ring-2 ring-sanskrit-gold shadow-glow' : 'shadow-soft'
          }`}
        />
        {inputValue && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearSearch}
            className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-secondary"
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>

      {/* Search results indicator */}
      {searchTerm && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute top-full mt-2 left-0 right-0 bg-card rounded-lg border border-border shadow-soft p-3 z-10"
        >
          <p className="text-sm text-muted-foreground text-center">
            {matchingHymns > 0 ? (
              <>
                Found <span className="font-medium text-primary">{matchingHymns}</span> hymns 
                matching "<span className="font-medium text-foreground">{searchTerm}</span>"
              </>
            ) : (
              <>
                No hymns found for "<span className="font-medium text-foreground">{searchTerm}</span>"
              </>
            )}
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default SearchBar;