import { motion } from 'motion/react';
import { Instagram, Facebook, Mail } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'Instagram',
      href: '#',
      icon: <Instagram className="w-4 h-4 stroke-[1.5]" />,
    },
    {
      name: 'Facebook',
      href: '#',
      icon: <Facebook className="w-4 h-4 stroke-[1.5]" />,
    },
    {
      name: 'Email',
      href: 'mailto:goldenstudi.management@gmail.com',
      icon: <Mail className="w-4 h-4 stroke-[1.5]" />,
    },
  ];

  return (
    <footer className="py-12 md:py-16 px-6 bg-dark-bg border-t border-gold/10 text-center relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col items-center">
        {/* Footer Brand Logo */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-serif text-2xl md:text-3xl text-gold tracking-[4px] uppercase mb-6"
        >
          GOLDEN STUDIO
        </motion.div>

        {/* Social circular links */}
        <div className="flex justify-center gap-4 mb-8">
          {socialLinks.map((link) => (
            <motion.a
              key={link.name}
              href={link.href}
              aria-label={link.name}
              whileHover={{ scale: 1.1, backgroundColor: '#C9A84C', color: '#0a0a0a' }}
              whileTap={{ scale: 0.9 }}
              className="w-10 h-10 border border-gold/20 rounded-full flex items-center justify-center text-gold bg-transparent transition-colors duration-300"
            >
              {link.icon}
            </motion.a>
          ))}
        </div>

        {/* Copyright notice */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 0.6 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xs text-light-gray font-light tracking-wide max-w-md"
        >
          © {currentYear} Golden Studio. All rights reserved. | Photography by Golden Studio
        </motion.p>
      </div>
    </footer>
  );
}
