import { useState, useEffect } from 'react';
import { Camera, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <>
      <motion.nav
        id="navbar"
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-5 md:px-12 ${
          scrolled
            ? 'bg-[#0a0a0ae0] backdrop-blur-md border-b border-gold/10 py-4 shadow-lg'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group" id="nav-logo-link">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="text-gold"
            >
              <img
                src="https://res.cloudinary.com/mesqeoie/image/upload/v1783171640/GS_logo_nqec43.png"
                alt="Golden Studio logo"
                className="w-24 h-24 md:w-36 md:h-36 object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </a>

          {/* Desktop Nav Links */}
          <ul className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="relative text-xs tracking-[1.5px] uppercase font-light text-white/90 hover:text-gold transition-colors duration-300 py-2 group"
                >
                  {link.name}
                  <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
            <li>
              <motion.a
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                href="#contact"
                className="text-xs tracking-[1.5px] uppercase font-medium text-gold border border-gold/30 hover:bg-gold hover:text-dark-bg hover:border-gold transition-all duration-300 px-5 py-2.5 rounded-sm"
              >
                Book Now
              </motion.a>
            </li>
          </ul>

          {/* Mobile Hamburguer Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gold focus:outline-none p-1.5"
            aria-label="Toggle Menu"
            id="mobile-menu-btn"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Nav Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-[#0a0a0af5] backdrop-blur-lg flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
              className="text-center"
            >
              <ul className="flex flex-col gap-8 mb-12">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="text-2xl font-serif text-white hover:text-gold tracking-[3px] transition-colors"
                    >
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-block text-sm tracking-[2px] uppercase font-medium text-gold border border-gold px-8 py-3 rounded-sm hover:bg-gold hover:text-dark-bg transition-all"
              >
                Book Now
              </motion.a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
