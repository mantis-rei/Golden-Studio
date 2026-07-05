import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Send, Instagram, MessageCircle } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', phone: '', service: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-12 md:py-16 px-6 md:px-12 bg-dark-bg relative overflow-hidden">
      {/* Background gradients */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold/2 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gold/1 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-24"
        >
          <span className="text-xs md:text-sm text-gold tracking-[4px] uppercase block mb-3 font-medium">
            Get In Touch
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-light text-white tracking-[2px]">
            Book Your <span className="text-gold italic font-normal">Session</span>
          </h2>
          <div className="w-10 h-[1px] bg-gold mx-auto my-6" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <h3 className="font-display text-2xl md:text-3xl font-light text-white mb-6 tracking-wide">
              Let's Create Something <span className="text-gold italic font-normal">Beautiful</span>
            </h3>
            <p className="font-serif text-base md:text-lg text-light-gray leading-relaxed mb-10 font-light">
              Ready to capture your precious moments? Reach out to us and let's discuss how we can bring your vision to life. We handle everything from venue styling to light orchestration.
            </p>

            {/* Info details */}
            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold bg-dark-card/50 rounded-sm">
                  <Phone className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[2px] text-light-gray block">
                    Phone
                  </span>
                  <a
                    href="tel:0792950684"
                    className="text-sm md:text-base text-white/90 hover:text-gold transition-colors font-light"
                  >
                    0792950684
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold bg-dark-card/50 rounded-sm">
                  <Mail className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[2px] text-light-gray block">
                    Email
                  </span>
                  <a
                    href="mailto:goldenstudi.management@gmail.com"
                    className="text-sm md:text-base text-white/90 hover:text-gold transition-colors font-light break-all"
                  >
                    goldenstudi.management@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold bg-dark-card/50 rounded-sm">
                  <MapPin className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[2px] text-light-gray block">
                    Studio
                  </span>
                  <span className="text-sm md:text-base text-white/90 font-light">
                    Kigali, Down Town
                  </span>
                </div>
              </div>
              
              {/* WhatsApp */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold bg-dark-card/50 rounded-sm hover:bg-gold/10 transition-colors">
                  <MessageCircle className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[2px] text-light-gray block">
                    WhatsApp
                  </span>
                  <a
                    href="https://wa.me/0792950684"
                    target="_blank" rel="noopener noreferrer"
                    className="text-sm md:text-base text-white/90 hover:text-gold transition-colors font-light"
                  >
                    Chat with us on WhatsApp
                  </a>
                </div>
              </div>

              {/* Instagram */}
              <div className="flex items-center gap-5">
                <div className="w-12 h-12 border border-gold/20 flex items-center justify-center text-gold bg-dark-card/50 rounded-sm hover:bg-gold/10 transition-colors">
                  <Instagram className="w-5 h-5 stroke-[1.5]" />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-[2px] text-light-gray block">
                    Instagram
                  </span>
                  <a
                    href="https://instagram.com/golden___studio"
                    target="_blank" rel="noopener noreferrer"
                    className="text-sm md:text-base text-white/90 hover:text-gold transition-colors font-light"
                  >
                    Follow on Instagram
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <form onSubmit={handleSubmit} className="space-y-8 bg-dark-card border border-gold/10 p-8 md:p-12 rounded-sm" id="booking-form">
              {/* Name */}
              <div className="relative group">
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder=" "
                  className="w-full bg-transparent border-b border-gold/20 focus:border-gold py-3 text-white placeholder-transparent focus:outline-none transition-all duration-300 font-light text-sm"
                />
                <label
                  htmlFor="name"
                  className="absolute left-0 top-3 text-xs md:text-sm text-light-gray/70 tracking-[2px] uppercase pointer-events-none transform origin-left transition-all duration-300 scale-100 group-focus-within:-translate-y-6 group-focus-within:scale-75 group-focus-within:text-gold select-none"
                  style={{
                    transform: formData.name ? 'translateY(-24px) scale(0.75)' : undefined,
                    color: formData.name ? 'var(--color-gold)' : undefined,
                  }}
                >
                  Your Name
                </label>
              </div>

              {/* Email */}
              <div className="relative group">
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder=" "
                  className="w-full bg-transparent border-b border-gold/20 focus:border-gold py-3 text-white placeholder-transparent focus:outline-none transition-all duration-300 font-light text-sm"
                />
                <label
                  htmlFor="email"
                  className="absolute left-0 top-3 text-xs md:text-sm text-light-gray/70 tracking-[2px] uppercase pointer-events-none transform origin-left transition-all duration-300 scale-100 group-focus-within:-translate-y-6 group-focus-within:scale-75 group-focus-within:text-gold select-none"
                  style={{
                    transform: formData.email ? 'translateY(-24px) scale(0.75)' : undefined,
                    color: formData.email ? 'var(--color-gold)' : undefined,
                  }}
                >
                  Email Address
                </label>
              </div>

              {/* Phone */}
              <div className="relative group">
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder=" "
                  className="w-full bg-transparent border-b border-gold/20 focus:border-gold py-3 text-white placeholder-transparent focus:outline-none transition-all duration-300 font-light text-sm"
                />
                <label
                  htmlFor="phone"
                  className="absolute left-0 top-3 text-xs md:text-sm text-light-gray/70 tracking-[2px] uppercase pointer-events-none transform origin-left transition-all duration-300 scale-100 group-focus-within:-translate-y-6 group-focus-within:scale-75 group-focus-within:text-gold select-none"
                  style={{
                    transform: formData.phone ? 'translateY(-24px) scale(0.75)' : undefined,
                    color: formData.phone ? 'var(--color-gold)' : undefined,
                  }}
                >
                  Phone Number
                </label>
              </div>

              {/* Service Selection */}
              <div className="relative group">
                <select
                  name="service"
                  id="service"
                  required
                  value={formData.service}
                  onChange={handleInputChange as any}
                  className="w-full bg-transparent border-b border-gold/20 focus:border-gold py-3 text-white focus:outline-none transition-all duration-300 font-light text-sm appearance-none cursor-pointer"
                >
                  <option value="" disabled className="bg-dark-card text-light-gray">Select a Service</option>
                  <option value="Studio Photoshoot" className="bg-dark-card text-white">Studio Photoshoot</option>
                  <option value="Engagement" className="bg-dark-card text-white">Engagement</option>
                  <option value="Private Shoots" className="bg-dark-card text-white">Private Shoots</option>
                  <option value="Wedding Ceremony" className="bg-dark-card text-white">Wedding Ceremony</option>
                  <option value="Home Parties" className="bg-dark-card text-white">Home Parties</option>
                </select>
                <div className="absolute right-0 top-4 pointer-events-none text-gold/50 text-xs">
                  ▼
                </div>
              </div>

              {/* Submit Button */}
              <div className="relative">
                <AnimatePresence mode="wait">
                  {submitted ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className="w-full py-4 text-center border border-gold bg-gold text-dark-bg uppercase text-xs md:text-sm tracking-[3px] font-medium"
                    >
                      Message Sent Successfully ✓
                    </motion.div>
                  ) : (
                    <motion.button
                      key="submit-btn"
                      type="submit"
                      whileHover={{ scale: 1.01 }}
                      whileTap={{ scale: 0.99 }}
                      className="w-full border border-gold hover:bg-gold hover:text-dark-bg text-gold uppercase text-xs md:text-sm tracking-[3px] font-light py-4 transition-all duration-300 flex items-center justify-center gap-3 cursor-pointer"
                    >
                      <Send className="w-4 h-4 stroke-[1.5]" />
                      Send Message
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
