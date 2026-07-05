import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GalleryItem } from '../types';

interface LightboxProps {
  images: GalleryItem[];
  currentIndex: number;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ images, currentIndex, onClose, onNavigate }: LightboxProps) {
  useEffect(() => {
    // Lock body scrolling when lightbox is active
    document.body.style.overflow = 'hidden';

    // Keyboard navigation listener
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentIndex]);

  const handlePrev = () => {
    onNavigate((currentIndex - 1 + images.length) % images.length);
  };

  const handleNext = () => {
    onNavigate((currentIndex + 1) % images.length);
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        onClick={onClose}
        className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
        id="lightbox-container"
      >
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.95 }}
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          className="absolute top-6 right-6 z-[110] text-gold/80 hover:text-gold bg-black/40 border border-gold/20 hover:border-gold p-2.5 rounded-full transition-colors focus:outline-none cursor-pointer"
          aria-label="Close Lightbox"
          id="lightbox-close-btn"
        >
          <X className="w-5 h-5" />
        </motion.button>

        {/* Navigation - Prev Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-[110] text-gold/80 hover:text-gold bg-black/30 border border-gold/10 hover:border-gold p-3 rounded-full transition-all focus:outline-none cursor-pointer"
          aria-label="Previous Image"
          id="lightbox-prev-btn"
        >
          <ChevronLeft className="w-6 h-6 md:w-8 md:h-8" />
        </button>

        {/* Image & Label Display */}
        <div 
          onClick={(e) => e.stopPropagation()} 
          className="relative max-w-5xl max-h-[85vh] flex flex-col items-center justify-center"
        >
          <motion.img
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.3 }}
            src={images[currentIndex].url}
            alt={images[currentIndex].label}
            className="max-w-full max-h-[75vh] object-contain rounded-sm border border-gold/15 shadow-2xl"
            referrerPolicy="no-referrer"
          />
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-center"
          >
            <p className="font-serif text-lg text-gold-light tracking-widest font-light uppercase">
              {images[currentIndex].label}
            </p>
          </motion.div>
        </div>

        {/* Navigation - Next Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-[110] text-gold/80 hover:text-gold bg-black/30 border border-gold/10 hover:border-gold p-3 rounded-full transition-all focus:outline-none cursor-pointer"
          aria-label="Next Image"
          id="lightbox-next-btn"
        >
          <ChevronRight className="w-6 h-6 md:w-8 md:h-8" />
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
