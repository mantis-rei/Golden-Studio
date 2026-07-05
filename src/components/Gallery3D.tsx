import { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';
import { GalleryItem } from '../types';
import Lightbox from './Lightbox';

export default function Gallery3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [windowWidth, setWindowWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const galleryImages: GalleryItem[] = [
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168230/gallery5_ttlzwl.webp', label: 'Golden Hour Session' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168230/gallery6_ywatas.webp', label: 'Editorial Feature' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168489/Gallery7_blmaoq.jpg', label: 'Atmospheric Mood' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168230/Gallery8_qdk2ze.jpg', label: 'Luxury Gala' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168520/Gallery9_kuyees.jpg', label: 'Studio Fine Art' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168228/Gallery10_f6dyp3.webp', label: 'Cinematic Ceremony' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168231/private_shoot_r9yypk.webp', label: 'Intimate Portraiture' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168231/Gallery1_alv6gd.webp', label: 'Elegant Portrait' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168231/gallery2_adwwyz.webp', label: 'Glow Silhouette' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168230/gallery3_lt0l9x.webp', label: 'Vibrant Candid' },
    { url: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168230/gallery4_qfogr3.webp', label: 'Classic Monochrome' }
  ];

  // Track window resizing to dynamically scale radius & card size for mobile responsiveness
  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Frame and ring parameters based on responsive breakpoints
  const isMobile = windowWidth < 640;
  const isTablet = windowWidth >= 640 && windowWidth < 1024;

  const radius = isMobile ? 140 : isTablet ? 220 : 320;
  const cardWidth = isMobile ? 100 : isTablet ? 140 : 180;
  const cardHeight = isMobile ? 140 : isTablet ? 190 : 240;

  // Track the scroll of the container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Use a soft spring to interpolate scroll position smoothly and optimize frame timing on mobile
  const smoothProgress = useSpring(scrollYProgress, {
    damping: 30,
    stiffness: 90,
    mass: 0.6,
  });

  // Map progress to a continuous smooth 360 rotation while pinned
  const scrollRotationY = useTransform(smoothProgress, [0, 1], [0, -360]);

  // Drag interaction - using MotionValue for immediate 1:1 tracking
  const dragRotation = useMotionValue(0);

  const handlePan = (e: any, info: any) => {
    // Modify the drag rotation based on pointer movement
    dragRotation.set(dragRotation.get() + info.delta.x * 0.5);
  };

  return (
    <>
      <div ref={containerRef} className="relative h-[140vh] bg-dark-card" id="gallery">
        {/* Sticky viewport for the 3D canvas */}
        <div className="sticky top-0 h-screen w-full flex flex-col justify-center gap-10 md:gap-14 overflow-hidden py-12 md:py-16 z-10">
          
          {/* Header (stuck inside sticky container to remain visible) */}
          <div className="text-center px-6 z-20">
            <span className="text-xs md:text-sm text-gold tracking-[4px] uppercase block mb-3 font-medium">
              Our Portfolio
            </span>
            <h2 className="font-display text-3xl md:text-5xl font-light text-white tracking-[2px]">
              The <span className="text-gold italic font-normal">Gallery</span>
            </h2>
            <div className="w-10 h-[1px] bg-gold mx-auto my-4 md:my-5" />
            <p className="font-serif text-sm md:text-lg text-light-gray max-w-xl mx-auto italic font-light">
              Scroll or drag to spin the ring and explore our captured moments
            </p>
          </div>

          {/* 3D Scene Wrapper with Perspective */}
          <div 
            className="relative w-full h-[280px] md:h-[340px] flex items-center justify-center z-10 touch-none cursor-grab active:cursor-grabbing" 
            style={{ perspective: '1200px' }}
          >
            <motion.div
              style={{
                rotateY: scrollRotationY,
                transformStyle: 'preserve-3d',
                width: `${radius * 2}px`,
                height: `${cardHeight}px`,
              }}
              className="absolute inset-0 m-auto flex items-center justify-center transition-transform duration-100 ease-out"
            >
              <motion.div
                onPan={handlePan}
                onDragStart={(e: React.DragEvent) => e.preventDefault()}
                style={{
                  rotateY: dragRotation,
                  transformStyle: 'preserve-3d',
                  width: '100%',
                  height: '100%',
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                {/* Central Glowing Tree */}
                <div 
                  className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                  style={{ transform: 'translateZ(0px)' }}
                >
                  {/* Tree Ambient Glow */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 bg-gold/15 rounded-full blur-3xl animate-pulse" />
                  
                  {/* Tree Trunk */}
                  <div className="absolute bottom-[-100px] left-1/2 -translate-x-1/2 w-1.5 h-[200px] bg-gradient-to-t from-gold-dark to-gold rounded-full" />
                  
                  {/* Branches & Leaves (organic CSS architecture) */}
                  <div className="absolute w-[80px] h-[1.5px] bg-gold/70 origin-left top-[-50px] left-0 rotate-[-25deg]" />
                  <div className="absolute w-[70px] h-[1.5px] bg-gold/70 origin-left top-[-30px] left-0 rotate-[40deg]" />
                  <div className="absolute w-[60px] h-[1.5px] bg-gold/70 origin-left top-[-10px] left-0 rotate-[-45deg]" />
                  <div className="absolute w-[50px] h-[1.5px] bg-gold/70 origin-left top-[20px] left-0 rotate-[35deg]" />
                  <div className="absolute w-[75px] h-[1.5px] bg-gold/70 origin-left top-[-70px] left-0 rotate-[60deg]" />
                  <div className="absolute w-[65px] h-[1.5px] bg-gold/70 origin-left top-[-90px] left-0 rotate-[-15deg]" />

                  {/* Leaves dots */}
                  <div className="absolute w-2 h-2 rounded-full bg-gold-light/60 top-[-55px] left-16 blur-[1px]" />
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-gold/70 top-[-25px] left-12 blur-[1px]" />
                  <div className="absolute w-2 h-2 rounded-full bg-gold-light/60 top-[-15px] left-10" />
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-gold/70 top-[25px] left-8" />
                  <div className="absolute w-2 h-2 rounded-full bg-gold-light/60 top-[-75px] left-14" />
                  <div className="absolute w-1.5 h-1.5 rounded-full bg-gold/70 top-[-95px] left-16" />
                </div>

                {/* Dynamic 3D Rotating Cards */}
                {galleryImages.map((img, idx) => {
                  const numCards = galleryImages.length;
                  const baseAngle = (idx / numCards) * 360;
                  
                  // Vertical wave for organic, floating feel on scroll
                  const angleRad = (idx / numCards) * Math.PI * 2;
                  const yOffset = Math.sin(angleRad * 2) * (isMobile ? 15 : 30);

                  return (
                    <div
                      key={img.url}
                      className="absolute cursor-pointer group pointer-events-auto"
                      style={{
                        width: `${cardWidth}px`,
                        height: `${cardHeight}px`,
                        transform: `rotateY(${baseAngle}deg) translateZ(${radius}px) translateY(${yOffset}px)`,
                        transformStyle: 'preserve-3d',
                        backfaceVisibility: 'visible',
                      }}
                      onClick={() => setLightboxIndex(idx)}
                    >
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        transition={{ duration: 0.4 }}
                        className="w-full h-full rounded-[4px] overflow-hidden border border-gold/25 shadow-2xl group-hover:border-gold group-hover:shadow-[0_0_20px_rgba(201,168,76,0.35)] transition-all duration-500"
                      >
                        {/* Image */}
                        <img
                          src={img.url}
                          alt={img.label}
                          className="w-full h-full object-cover filter brightness-95 group-hover:brightness-100 transition-all duration-500 pointer-events-none select-none"
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          draggable={false}
                        />

                        {/* Text Overlay */}
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark-bg/95 via-dark-bg/40 to-transparent p-4 flex flex-col justify-end translate-y-1 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none">
                          <span className="font-serif text-xs md:text-sm text-gold-light tracking-wider uppercase font-medium">
                            {img.label}
                          </span>
                        </div>
                      </motion.div>
                    </div>
                  );
                })}
              </motion.div>
            </motion.div>
          </div>

          {/* Prompt at bottom */}
          <div className="text-center px-6 z-20 pointer-events-none">
            <span className="text-[10px] tracking-[3px] uppercase text-gold/60">
              Spin to Explore
            </span>
          </div>
        </div>
      </div>

      {/* Connected Lightbox Modal */}
      {lightboxIndex !== null && (
        <Lightbox
          images={galleryImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
