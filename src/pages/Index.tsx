import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, BookOpen, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Sidebar from '@/components/Sidebar';
import SearchBar from '@/components/SearchBar';
import HymnViewer from '@/components/HymnViewer';
import Quiz from '@/components/Quiz';
import rigvedaData from '@/data/rigveda.json';

interface HymnData {
  mandala: number;
  hymn: number;
  text: string;
}

const Index = () => {
  const [selectedHymn, setSelectedHymn] = useState<HymnData | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  
  const hymns: HymnData[] = rigvedaData;

  // Filter hymns based on search term
  const filteredHymns = searchTerm
    ? hymns.filter(hymn => 
        hymn.text.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : hymns;

  // Handle search term changes
  const handleSearchChange = (term: string) => {
    setSearchTerm(term);
    // Auto-select first matching hymn when searching
    if (term && filteredHymns.length > 0) {
      const firstMatch = filteredHymns[0];
      if (!selectedHymn || selectedHymn.mandala !== firstMatch.mandala || selectedHymn.hymn !== firstMatch.hymn) {
        setSelectedHymn(firstMatch);
      }
    }
  };

  // Handle hymn selection
  const handleHymnSelect = (hymn: HymnData) => {
    setSelectedHymn(hymn);
    setIsMobileSidebarOpen(false); // Close mobile sidebar when hymn is selected
  };

  // Close mobile sidebar on escape
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsMobileSidebarOpen(false);
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-background font-inter">
      {/* Header */}
      <motion.header 
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-card/80 backdrop-blur-sm border-b border-border/50 shadow-soft sticky top-0 z-30"
      >
        <div className="flex items-center justify-between p-4 lg:px-6">
          {/* Left side - Mobile menu + Title */}
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </Button>
            
            <motion.div 
              className="flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
            >
              <div className="w-8 h-8 bg-gradient-primary rounded-lg flex items-center justify-center shadow-soft">
                <BookOpen className="w-4 h-4 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-lg lg:text-xl font-bold text-warm-brown">
                  Rig Veda Explorer
                </h1>
                <div className="hidden sm:flex items-center gap-2 text-xs text-muted-foreground">
                  <Sparkles className="w-3 h-3" />
                  <span>Ancient Wisdom & Interactive Quiz</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Center - Search bar */}
          <div className="flex-1 flex justify-center mx-4 lg:mx-8">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={handleSearchChange}
              totalHymns={hymns.length}
              matchingHymns={filteredHymns.length}
            />
          </div>

          {/* Right side - Quiz button */}
          <Button
            onClick={() => setShowQuiz(true)}
            className="font-inter shadow-soft"
            size="sm"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Start</span> Quiz
          </Button>
        </div>
      </motion.header>

      {/* Main content */}
      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <Sidebar
          hymns={filteredHymns}
          selectedHymn={selectedHymn}
          onHymnSelect={handleHymnSelect}
          searchTerm={searchTerm}
          isMobileOpen={isMobileSidebarOpen}
          onMobileToggle={() => setIsMobileSidebarOpen(!isMobileSidebarOpen)}
        />

        {/* Main content area */}
        <motion.main 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex flex-col"
        >
          <HymnViewer hymn={selectedHymn} searchTerm={searchTerm} />
        </motion.main>
      </div>

      {/* Quiz Modal */}
      {showQuiz && (
        <Quiz
          hymns={hymns}
          onClose={() => setShowQuiz(false)}
        />
      )}
    </div>
  );
};

export default Index;
