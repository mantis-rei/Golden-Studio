import { motion } from 'motion/react';
import { Camera, Heart, Sparkles, User, Home, Calendar } from 'lucide-react';
import { ServiceItem } from '../types';

export default function Services() {
  const services: ServiceItem[] = [
    {
      id: 'wedding',
      number: '01',
      title: 'Wedding Ceremony',
      description: 'Capturing the magic of your special day with cinematic elegance and heartfelt moments that last forever.',
      iconName: 'heart',
    },
    {
      id: 'engagement',
      number: '02',
      title: 'Engagement Shoot',
      description: 'Celebrate your love story with stunning engagement photography that captures your unique connection and joy.',
      iconName: 'heart',
    },
    {
      id: 'studio',
      number: '03',
      title: 'Studio Photoshoot',
      description: 'Professional studio sessions with expert lighting and direction to create flawless, magazine-quality portraits.',
      iconName: 'camera',
    },
    {
      id: 'private',
      number: '04',
      title: 'Private Shoots',
      description: 'Intimate, personalized photography sessions designed around your vision in a comfortable, private setting.',
      iconName: 'sparkles',
    },
    {
      id: 'parties',
      number: '05',
      title: 'Home Parties',
      description: 'Capture the warmth and energy of your gatherings with candid, lifestyle photography that tells your story.',
      iconName: 'home',
    },
    {
      id: 'events',
      number: '06',
      title: 'Event Coverage',
      description: 'Comprehensive event photography that documents every important moment, from arrival to the final farewell.',
      iconName: 'calendar',
    },
  ];

  const serviceImages: Record<string, string> = {
    wedding: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168232/wedding_tbzpg1.webp',
    engagement: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168232/engagement_ablsr9.jpg',
    studio: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168232/studeio_photoshoot_miqbuu.webp',
    private: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168231/private_shoot_r9yypk.webp',
    parties: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168231/Home_parties_kwwoqw.webp',
    events: 'https://res.cloudinary.com/mesqeoie/image/upload/v1783168231/Event_coverage_shhots_eqnw5b.webp',
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'camera':
        return <Camera className="w-5 h-5 stroke-[1.5] text-gold" />;
      case 'heart':
        return <Heart className="w-5 h-5 stroke-[1.5] text-gold" />;
      case 'sparkles':
        return <Sparkles className="w-5 h-5 stroke-[1.5] text-gold" />;
      case 'home':
        return <Home className="w-5 h-5 stroke-[1.5] text-gold" />;
      case 'calendar':
        return <Calendar className="w-5 h-5 stroke-[1.5] text-gold" />;
      default:
        return <User className="w-5 h-5 stroke-[1.5] text-gold" />;
    }
  };

  return (
    <section id="services" className="py-12 md:py-16 px-6 md:px-12 bg-dark-bg relative overflow-hidden">
      {/* Decorative details */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-gold/1 rounded-full blur-3xl pointer-events-none" />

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
            What We Offer
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-light text-white tracking-[2px]">
            Our <span className="text-gold italic font-normal">Services</span>
          </h2>
          <div className="w-10 h-[1px] bg-gold mx-auto my-6" />
          <p className="font-serif text-lg md:text-xl text-light-gray max-w-xl mx-auto italic font-light leading-relaxed">
            Professional photography services tailored to your unique vision
          </p>
        </motion.div>

        {/* Services Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{
                y: -10,
                borderColor: 'rgba(201, 168, 76, 0.4)',
                boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
              }}
              className="relative bg-dark-card border border-gold/10 rounded-sm overflow-hidden transition-all duration-300 group cursor-pointer flex flex-col justify-between min-h-[380px]"
            >
              {/* Card top-glow gradient */}
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-20" />

              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-dark-bg border-b border-gold/10">
                <img
                  src={serviceImages[service.id]}
                  alt={service.title}
                  className="w-full h-full object-cover object-[center_20%] filter brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-card via-transparent to-transparent opacity-60" />
                <span className="absolute top-4 right-4 font-display text-4xl font-bold text-gold/15 group-hover:text-gold/45 transition-colors select-none">
                  {service.number}
                </span>
              </div>

              {/* Content Container */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  {/* Title */}
                  <h3 className="font-display text-lg text-white font-light tracking-wide mb-3 group-hover:text-gold transition-colors flex items-center gap-2">
                    {getIcon(service.iconName)}
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="font-serif text-sm text-light-gray leading-relaxed font-light">
                    {service.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
