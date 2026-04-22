import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { ChevronDown } from 'lucide-react';

const HeroSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-brand-offwhite"
    >
      {/* Background Image with Parallax */}
      <motion.div 
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
        style={{ y, scale }}
      >
        <div 
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop')",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/30 via-brand-dark/10 to-brand-offwhite" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
        {/* Main Headline */}
        <motion.div
          style={{ opacity }}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-center"
        >
          <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-black montserrat tracking-tighter text-white drop-shadow-2xl">
            PURE
          </h1>
          <h1 className="text-7xl md:text-9xl lg:text-[12rem] font-black montserrat tracking-tighter text-brand-red drop-shadow-2xl -mt-4 md:-mt-8">
            PRESTIGE
          </h1>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="inter text-lg md:text-xl text-white/90 mt-8 max-w-md text-center uppercase tracking-[0.3em]"
        >
          Luxury Fashion Redefined
        </motion.p>

        {/* Floating Detail Cards */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute left-8 md:left-16 top-1/3 bg-white/90 backdrop-blur-sm p-4 shadow-xl rounded-sm"
        >
          <p className="montserrat font-bold text-brand-dark text-sm">SILK EDITION</p>
          <p className="inter text-xs text-brand-dark/60 mt-1">Premium Collection</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="absolute right-8 md:right-16 bottom-1/3 bg-brand-dark/90 backdrop-blur-sm p-4 shadow-xl rounded-sm"
        >
          <p className="montserrat font-bold text-white text-sm">HANDCRAFTED</p>
          <p className="inter text-xs text-white/60 mt-1">Italian Excellence</p>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="inter text-xs text-white uppercase tracking-widest rotate-90 origin-center mb-8">
            Scroll to Explore
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2"
          >
            <motion.div
              animate={{ opacity: [1, 0, 1], y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1.5 h-1.5 bg-white rounded-full"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
