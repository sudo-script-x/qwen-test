import { motion, useMotionValue, useTransform } from 'framer-motion';
import { useState, useRef } from 'react';
import { Grid3X3, X } from 'lucide-react';

const LogoShowcase = () => {
  const [showGrid, setShowGrid] = useState(false);
  const cardRef = useRef(null);
  
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const rotateX = useTransform(y, [-100, 100], [15, -15]);
  const rotateY = useTransform(x, [-100, 100], [-15, 15]);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set(e.clientX - centerX);
    y.set(e.clientY - centerY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="py-24 bg-lightgreen relative overflow-hidden">
      {/* Organic Accent Shapes */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-limestroke/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-brand-red/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

      <div className="max-w-ultra mx-auto px-8">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="montserrat font-black text-4xl md:text-6xl text-brand-dark">
            KENTYLE
          </h2>
          <p className="playfair italic text-xl md:text-2xl text-brand-dark/70 mt-4">
            Brand Identity Showcase
          </p>
          
          {/* Grid Toggle Button */}
          <button
            onClick={() => setShowGrid(!showGrid)}
            className="mt-8 flex items-center gap-2 mx-auto px-6 py-3 bg-brand-dark text-white rounded-full inter text-sm uppercase tracking-wider hover:bg-brand-red transition-colors"
          >
            {showGrid ? <X size={18} /> : <Grid3X3 size={18} />}
            {showGrid ? 'Hide Grid' : 'Show Design Grid'}
          </button>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* 3D Tilt Lookbook Card */}
          <motion.div
            ref={cardRef}
            style={{ rotateX, rotateY, perspective: 1000 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative cursor-pointer"
          >
            <div className={`relative aspect-[4/5] bg-white shadow-2xl rounded-sm overflow-hidden ${showGrid ? 'bg-[url("data:image/svg+xml,%3Csvg width=\"40\" height=\"40\" viewBox=\"0 0 40 40\" xmlns=\"http://www.w3.org/2000/svg%3E%3Cg fill=\"%238B2F2F\" fill-opacity=\"0.1\" fill-rule=\"evenodd%3E%3Cpath d=\"M0 40L40 0H20L0 20M40 40V20L20 40\"/%3E%3C/g%3E%3C/svg%3E")]' : ''}`}>
              <img
                src="https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop"
                alt="Lookbook"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent" />
              
              {/* Card Content */}
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="inter text-white text-xs uppercase tracking-[0.2em] mb-2">
                  Fall/Winter 2024
                </p>
                <h3 className="montserrat font-black text-3xl text-white">
                  LOOKBOOK
                </h3>
                <p className="playfair italic text-white/80 mt-2">
                  Discover the essence of modern luxury
                </p>
              </div>

              {/* Corner Accents */}
              <div className="absolute top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-white/50" />
              <div className="absolute top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-white/50" />
              <div className="absolute bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-white/50" />
              <div className="absolute bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-white/50" />
            </div>
          </motion.div>

          {/* Laptop Mockup Section */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative bg-brand-dark rounded-lg p-2 shadow-2xl">
              {/* Laptop Screen */}
              <div className="aspect-video bg-brand-offwhite rounded overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop"
                  alt="Online Store Interface"
                  className="w-full h-full object-cover"
                />
                {/* Overlay UI Elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <p className="montserrat font-black text-2xl text-white drop-shadow-lg">
                      GLAM GARMENTS
                    </p>
                    <p className="inter text-white/80 text-sm mt-2">
                      Shop the Collection
                    </p>
                  </div>
                </div>
              </div>
              
              {/* Laptop Base */}
              <div className="h-3 bg-gradient-to-b from-gray-700 to-gray-800 rounded-b" />
            </div>

            {/* Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="absolute -bottom-6 -right-6 bg-brand-red text-white p-6 rounded-full shadow-xl"
            >
              <p className="montserrat font-bold text-2xl">100%</p>
              <p className="inter text-xs uppercase tracking-wider">Authentic</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default LogoShowcase;
