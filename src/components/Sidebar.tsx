import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HymnData {
  mandala: number;
  hymn: number;
  text: string;
}

interface SidebarProps {
  hymns: HymnData[];
  selectedHymn: HymnData | null;
  onHymnSelect: (hymn: HymnData) => void;
  searchTerm: string;
  isMobileOpen: boolean;
  onMobileToggle: () => void;
}

const Sidebar = ({ hymns, selectedHymn, onHymnSelect, searchTerm, isMobileOpen, onMobileToggle }: SidebarProps) => {
  const [expandedMandalas, setExpandedMandalas] = useState<Set<number>>(new Set([1]));

  // Group hymns by mandala
  const hymnsByMandala = hymns.reduce((acc, hymn) => {
    if (!acc[hymn.mandala]) {
      acc[hymn.mandala] = [];
    }
    acc[hymn.mandala].push(hymn);
    return acc;
  }, {} as Record<number, HymnData[]>);

  // Filter hymns based on search term
  const filteredHymns = searchTerm
    ? hymns.filter(hymn => 
        hymn.text.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : hymns;

  const filteredHymnsByMandala = filteredHymns.reduce((acc, hymn) => {
    if (!acc[hymn.mandala]) {
      acc[hymn.mandala] = [];
    }
    acc[hymn.mandala].push(hymn);
    return acc;
  }, {} as Record<number, HymnData[]>);

  const toggleMandala = (mandala: number) => {
    const newExpanded = new Set(expandedMandalas);
    if (newExpanded.has(mandala)) {
      newExpanded.delete(mandala);
    } else {
      newExpanded.add(mandala);
    }
    setExpandedMandalas(newExpanded);
  };

  const sidebarContent = (
    <div className="h-full flex flex-col bg-gradient-card border-r border-border shadow-soft font-inter">
      {/* Mobile close button */}
      <div className="lg:hidden flex justify-between items-center p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Mandalas</h2>
        <Button variant="ghost" size="sm" onClick={onMobileToggle}>
          <X className="h-4 w-4" />
        </Button>
      </div>

      {/* Desktop title */}
      <div className="hidden lg:block p-4 border-b border-border">
        <h2 className="text-lg font-semibold text-foreground">Mandalas</h2>
        <p className="text-sm text-muted-foreground">Ancient Vedic Hymns</p>
      </div>

      {/* Mandalas list */}
      <div className="flex-1 overflow-y-auto p-2">
        {Object.keys(filteredHymnsByMandala).length === 0 && searchTerm ? (
          <div className="p-4 text-center text-muted-foreground">
            <p>No hymns found matching "{searchTerm}"</p>
          </div>
        ) : (
          Object.entries(filteredHymnsByMandala)
            .sort(([a], [b]) => parseInt(a) - parseInt(b))
            .map(([mandala, mandalaHymns]) => {
              const mandalaNum = parseInt(mandala);
              const isExpanded = expandedMandalas.has(mandalaNum);
              
              return (
                <motion.div
                  key={mandala}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-2"
                >
                  {/* Mandala header */}
                  <Button
                    variant="ghost"
                    className="w-full justify-between p-3 h-auto hover:bg-secondary/50 transition-colors"
                    onClick={() => toggleMandala(mandalaNum)}
                  >
                    <span className="text-sm font-medium text-warm-brown">
                      Mandala {mandala}
                    </span>
                    <motion.div
                      animate={{ rotate: isExpanded ? 90 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </motion.div>
                  </Button>

                  {/* Hymns list */}
                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <div className="pl-4 space-y-1">
                          {mandalaHymns
                            .sort((a, b) => a.hymn - b.hymn)
                            .map((hymn) => (
                              <motion.button
                                key={`${hymn.mandala}-${hymn.hymn}`}
                                whileHover={{ x: 4 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onHymnSelect(hymn)}
                                className={`w-full text-left p-2 rounded-lg text-sm transition-all duration-200 ${
                                  selectedHymn?.mandala === hymn.mandala && 
                                  selectedHymn?.hymn === hymn.hymn
                                    ? 'bg-primary text-primary-foreground shadow-soft'
                                    : 'hover:bg-secondary/70 text-muted-foreground hover:text-foreground'
                                }`}
                              >
                                <div className="flex items-center justify-between">
                                  <span>Hymn {hymn.hymn}</span>
                                  {searchTerm && hymn.text.toLowerCase().includes(searchTerm.toLowerCase()) && (
                                    <div className="w-2 h-2 bg-sanskrit-gold rounded-full animate-glow" />
                                  )}
                                </div>
                              </motion.button>
                            ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })
        )}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
            onClick={onMobileToggle}
          />
        )}
      </AnimatePresence>

      {/* Desktop sidebar */}
      <div className="hidden lg:block w-80 h-full">
        {sidebarContent}
      </div>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="lg:hidden fixed left-0 top-0 w-80 h-full z-50"
          >
            {sidebarContent}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Sidebar;