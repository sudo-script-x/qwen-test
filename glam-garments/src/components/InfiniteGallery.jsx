import { motion } from 'framer-motion';

const InfiniteGallery = () => {
  const items = [
    { id: '01', name: 'Silk Dress', image: 'https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?q=80&w=1946&auto=format&fit=crop' },
    { id: '02', name: 'Leather Jacket', image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1936&auto=format&fit=crop' },
    { id: '03', name: 'Wool Coat', image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=1974&auto=format&fit=crop' },
    { id: '04', name: 'Evening Gown', image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?q=80&w=1908&auto=format&fit=crop' },
    { id: '05', name: 'Cashmere Sweater', image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=1964&auto=format&fit=crop' },
    { id: '06', name: 'Designer Blazer', image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1936&auto=format&fit=crop' },
  ];

  return (
    <section className="py-20 bg-brand-dark overflow-hidden">
      <div className="max-w-ultra mx-auto px-8 mb-12">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="montserrat font-black text-4xl md:text-6xl text-white"
        >
          THE COLLECTION
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="inter text-white/60 mt-4 uppercase tracking-widest"
        >
          Infinite Elegance
        </motion.p>
      </div>

      {/* Infinite Horizontal Scroll */}
      <div className="relative">
        <motion.div 
          className="flex gap-8"
          animate={{ x: [0, -50] }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        >
          {[...items, ...items, ...items].map((item, index) => (
            <motion.div
              key={`${item.id}-${index}`}
              className="group relative flex-shrink-0 w-80 md:w-96"
              whileHover={{ scale: 1.02 }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-transparent opacity-60" />
                
                {/* ID Tag */}
                <div className="absolute top-4 right-4 w-12 h-12 bg-brand-red/90 backdrop-blur-sm text-white flex items-center justify-center rounded-full montserrat font-bold text-sm">
                  {item.id}
                </div>

                {/* Hover Info */}
                <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="inter text-white text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {item.name}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default InfiniteGallery;
