import { motion } from 'motion/react';

export default function About() {
  const features = [
    'Wedding Photography',
    'Engagement Shoots',
    'Studio Portraits',
    'Private Sessions',
    'Event Coverage',
    'Home Parties',
  ];

  return (
    <section id="about" className="relative py-12 md:py-16 px-6 md:px-12 bg-dark-card overflow-hidden">
      {/* Visual background details */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold/3 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gold/2 rounded-full blur-3xl pointer-events-none" />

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
            Our Story
          </span>
          <h2 className="font-display text-3xl md:text-5xl font-light text-white tracking-[2px]">
            About <span className="text-gold italic font-normal">Golden Studio</span>
          </h2>
          <div className="w-10 h-[1px] bg-gold mx-auto my-6" />
          <p className="font-serif text-lg md:text-xl text-light-gray max-w-xl mx-auto italic font-light leading-relaxed">
            Where every frame tells a story and every moment becomes a masterpiece
          </p>
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image Column */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative group cursor-pointer"
          >
            {/* The offset gold frame */}
            <div className="absolute inset-0 border border-gold translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500 pointer-events-none z-0" />

            {/* The Video of GS Interior */}
            <div className="relative overflow-hidden z-10 bg-dark-bg rounded-sm border border-gold/15 shadow-2xl">
              <video
                src="https://res.cloudinary.com/mesqeoie/video/upload/v1783177236/GS_interior_30fps_vdpijy.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-[350px] sm:h-[450px] md:h-[500px] object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-dark-bg/80 backdrop-blur-sm border border-gold/20 px-3 py-1.5 rounded-sm pointer-events-none">
                <span className="font-mono text-[9px] tracking-[2px] uppercase text-gold font-medium">
                  Studio Interior Tour
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text Column */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col justify-center"
          >
            <h3 className="font-display text-2xl md:text-3xl font-light text-white mb-6 tracking-wide">
              Crafting <span className="text-gold italic font-normal">Visual</span> Excellence
            </h3>
            <p className="font-serif text-base md:text-lg text-light-gray leading-relaxed mb-6 font-light">
              At Golden Studio, we believe that every moment deserves to be preserved with elegance and artistry. Our team of passionate photographers brings creativity, precision, and an eye for detail to every project we undertake. From intimate portraits to grand celebrations, we transform fleeting moments into timeless memories.
            </p>
            <p className="font-serif text-base md:text-lg text-light-gray leading-relaxed mb-10 font-light">
              With years of experience in wedding ceremonies, engagement shoots, studio portraits, and private events, we deliver photography that speaks to the heart and stands the test of time.
            </p>

            {/* Features Staggered Grid */}
            <div className="grid grid-cols-2 gap-4">
              {features.map((feature, idx) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.1 * idx }}
                  className="flex items-center gap-3"
                >
                  <div className="w-2 h-2 bg-gold rotate-45 flex-shrink-0" />
                  <span className="text-xs md:text-sm text-white/90 font-light tracking-wide">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
