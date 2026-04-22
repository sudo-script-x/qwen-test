import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const TypographyHero = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-20%']);

  const garments = [
    { id: '01', name: 'Silk Evening Gown', price: '$799.99', image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=1974&auto=format&fit=crop' },
    { id: '02', name: 'Velvet Blazer', price: '$549.99', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop' },
    { id: '03', name: 'Cashmere Coat', price: '$1,299.99', image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?q=80&w=1974&auto=format&fit=crop' },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-brand-offwhite overflow-hidden py-20"
    >
      {/* Corridor Design Elements */}
      <div className="absolute top-0 left-0 w-32 h-32 border-l-2 border-t-2 border-brand-dark/20 m-8" />
      <div className="absolute top-0 right-0 w-32 h-32 border-r-2 border-t-2 border-brand-dark/20 m-8" />
      <div className="absolute bottom-0 left-0 w-32 h-32 border-l-2 border-b-2 border-brand-dark/20 m-8" />
      <div className="absolute bottom-0 right-0 w-32 h-32 border-r-2 border-b-2 border-brand-dark/20 m-8" />

      {/* Technical Dimensions - Top Left */}
      <div className="absolute top-10 left-12 inter text-xs text-brand-dark/40">
        <p>WIDTH: 1800PX</p>
        <p>HEIGHT: AUTO</p>
        <p>DPI: 300</p>
      </div>

      {/* Vertical Brand Label - Left */}
      <div className="absolute left-4 top-1/2 -translate-y-1/2 inter text-xs text-brand-dark/30 writing-vertical uppercase tracking-widest">
        Glam Garments — Pure Prestige Collection
      </div>

      {/* Pricing Metadata - Right */}
      <div className="absolute right-12 top-1/4 inter text-sm">
        <p className="text-brand-dark/60 mb-2">STARTING FROM</p>
        <p className="montserrat font-bold text-brand-red text-2xl">$799.99</p>
      </div>

      {/* Main Typography with Parallax */}
      <motion.div 
        className="relative z-10 max-w-ultra mx-auto px-8"
        style={{ y: textY }}
      >
        <div className="relative">
          <motion.h2 
            className="playfair text-[12vw] md:text-[10vw] leading-none text-brand-dark/10 absolute -top-20 md:-top-32 left-0 select-none"
            style={{ y: bgY }}
          >
            FASHION
          </motion.h2>
          
          <div className="relative z-10">
            <h2 className="playfair text-6xl md:text-8xl lg:text-9xl font-bold text-brand-dark italic">
              Fashion That
            </h2>
            <h2 className="playfair text-6xl md:text-8xl lg:text-9xl font-bold text-brand-red italic -mt-4 md:-mt-8">
              Inspires Style
            </h2>
          </div>

          {/* Overlapping Images */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-20">
            {garments.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 100 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="group relative"
              >
                <div className="relative overflow-hidden aspect-[3/4]">
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover"
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {/* ID Tag */}
                  <div className="absolute top-4 left-4 w-10 h-10 bg-brand-red text-white flex items-center justify-center rounded-full montserrat font-bold">
                    {item.id}
                  </div>

                  {/* Product Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <p className="inter text-white text-sm uppercase tracking-wider">{item.name}</p>
                    <p className="montserrat font-bold text-brand-orange text-xl mt-1">{item.price}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default TypographyHero;
