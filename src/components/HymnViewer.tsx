import { motion } from 'framer-motion';
import { Book, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';

interface HymnData {
  mandala: number;
  hymn: number;
  text: string;
}

interface HymnViewerProps {
  hymn: HymnData | null;
  searchTerm: string;
}

const HymnViewer = ({ hymn, searchTerm }: HymnViewerProps) => {
  // Function to highlight search terms
  const highlightText = (text: string, term: string) => {
    if (!term) return text;
    
    const regex = new RegExp(`(${term})`, 'gi');
    const parts = text.split(regex);
    
    return parts.map((part, index) => 
      regex.test(part) ? (
        <motion.mark
          key={index}
          className="bg-sanskrit-gold/30 text-warm-brown rounded px-1 font-medium"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.2 }}
        >
          {part}
        </motion.mark>
      ) : part
    );
  };

  if (!hymn) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-1 flex items-center justify-center p-8"
      >
        <Card className="max-w-md w-full text-center shadow-medium bg-gradient-card border-border/50">
          <CardHeader className="pb-4">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4"
            >
              <Book className="w-8 h-8 text-primary-foreground" />
            </motion.div>
            <h2 className="text-xl font-semibold text-foreground font-inter">
              Welcome to the Rig Veda Explorer
            </h2>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground font-inter leading-relaxed">
              Select a hymn from the sidebar to begin exploring the ancient wisdom 
              of the Rig Veda, one of humanity's oldest sacred texts.
            </p>
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              className="flex items-center justify-center gap-2 mt-4 text-sm text-sanskrit-gold"
            >
              <Sparkles className="w-4 h-4" />
              <span>Choose a Mandala to start</span>
              <Sparkles className="w-4 h-4" />
            </motion.div>
          </CardContent>
        </Card>
      </motion.div>
    );
  }

  return (
    <motion.div
      key={`${hymn.mandala}-${hymn.hymn}`}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="flex-1 p-6 lg:p-8 overflow-y-auto"
    >
      <Card className="max-w-4xl mx-auto shadow-medium bg-gradient-card border-border/50">
        <CardHeader className="border-b border-border/50 bg-gradient-primary/5">
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
            className="flex items-center gap-3"
          >
            <div className="w-12 h-12 bg-gradient-primary rounded-lg flex items-center justify-center shadow-soft">
              <Book className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl lg:text-3xl font-bold text-warm-brown font-inter">
                Mandala {hymn.mandala}, Hymn {hymn.hymn}
              </h1>
              <p className="text-muted-foreground font-inter">
                Ancient Vedic Hymn · Sacred Text
              </p>
            </div>
          </motion.div>
        </CardHeader>
        
        <CardContent className="p-6 lg:p-8">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="relative"
          >
            {/* Decorative elements */}
            <div className="absolute -top-2 -left-2 w-8 h-8 text-6xl text-sanskrit-gold/20 font-serif select-none">
              "
            </div>
            <div className="absolute -bottom-4 -right-2 w-8 h-8 text-6xl text-sanskrit-gold/20 font-serif select-none rotate-180">
              "
            </div>
            
            {/* Hymn text */}
            <div className="relative z-10 pl-6 pr-6">
              <p className="text-lg lg:text-xl leading-relaxed text-warm-brown font-merriweather tracking-wide">
                {highlightText(hymn.text, searchTerm)}
              </p>
            </div>
            
            {/* Attribution */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.4 }}
              className="mt-8 pt-6 border-t border-border/30 text-center"
            >
              <p className="text-sm text-muted-foreground font-inter italic">
                — From the Rig Veda, composed circa 1500-1000 BCE —
              </p>
            </motion.div>
          </motion.div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default HymnViewer;