import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

interface CounterProps {
  target: number;
  label: string;
}

function Counter({ target, label }: CounterProps) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = target;
    if (start === end) return;

    const totalDuration = 2000;
    const incrementTime = Math.max(Math.floor(totalDuration / end), 20);

    const timer = setInterval(() => {
      start += Math.ceil(end / 100);
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="text-center">
      <span className="font-display text-3xl md:text-5xl font-medium text-gold block">
        {count}+
      </span>
      <span className="text-[10px] md:text-xs tracking-[2px] uppercase text-light-gray mt-1 block">
        {label}
      </span>
    </div>
  );
}

export default function Hero() {
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; delay: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate static floating particles
    const generatedParticles = Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5,
      duration: Math.random() * 8 + 6,
    }));
    setParticles(generatedParticles);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-dark-bg"
    >
      {/* Background radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.04)_0%,transparent_70%)] pointer-events-none" />

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: '100vh', x: `${p.x}vw` }}
            animate={{
              opacity: [0, 0.7, 0.7, 0],
              y: '-10vh',
            }}
            transition={{
              duration: p.duration,
              repeat: Infinity,
              delay: p.delay,
              ease: 'linear',
            }}
            className="absolute rounded-full bg-gold"
            style={{
              width: p.size,
              height: p.size,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center">
        {/* Glowing Vector Camera Logo */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: 'easeOut' }}
          className="w-28 h-28 md:w-36 md:h-36 mb-6 md:mb-8 text-gold drop-shadow-[0_0_20px_rgba(201,168,76,0.3)] bg-gradient-to-b from-gold/5 to-transparent p-4 rounded-full border border-gold/10"
        >
          <img
            src="https://res.cloudinary.com/mesqeoie/image/upload/v1783171640/GS_logo_nqec43.png"
            alt="Golden Studio logo"
            className="w-full h-full object-contain filter drop-shadow-[0_4px_10px_rgba(0,0,0,0.8)]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: 'easeOut' }}
          className="font-display text-4xl sm:text-6xl md:text-8xl font-light text-white tracking-[6px] md:tracking-[12px] uppercase mb-4"
        >
          <span className="text-gold">GOLDEN</span> STUDIO
        </motion.h1>

        {/* Separator Line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.7, ease: 'easeOut' }}
          className="w-16 h-[1px] bg-gold mb-6"
        />

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9, ease: 'easeOut' }}
          className="font-serif text-lg md:text-2xl text-light-gray tracking-[3px] font-light italic mb-12 md:mb-16"
        >
          Capturing Timeless Moments
        </motion.p>

        {/* Live Counter Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 1.1, ease: 'easeOut' }}
          className="flex justify-center items-center gap-10 md:gap-16 border-t border-b border-gold/15 py-6 px-10 md:px-16"
        >
          <Counter target={40} label="Projects" />
          <div className="w-[1px] h-8 bg-gold/15" />
          <Counter target={124} label="Happy Clients" />
          <div className="w-[1px] h-8 bg-gold/15" />
          <Counter target={159} label="Collaborations" />
        </motion.div>

        {/* Down Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 pointer-events-none"
        >
          <span className="text-[9px] tracking-[3px] uppercase text-light-gray font-light">
            Scroll
          </span>
          <motion.div
            animate={{
              y: [0, 10, 0],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="w-[1px] h-10 bg-gradient-to-b from-gold to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
