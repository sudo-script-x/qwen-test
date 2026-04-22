import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import { Gem, TrendingUp, Globe } from 'lucide-react';

const AboutStats = () => {
  const [customers, setCustomers] = useState(0);
  const [designs, setDesigns] = useState(0);

  useEffect(() => {
    const duration = 2000;
    const steps = 60;
    const customerIncrement = 25000 / steps;
    const designIncrement = 1000 / steps;
    
    let step = 0;
    const timer = setInterval(() => {
      step++;
      setCustomers(Math.min(Math.floor(customerIncrement * step), 25000));
      setDesigns(Math.min(Math.floor(designIncrement * step), 1000));
      
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: Gem,
      title: "Premium Fabrics",
      description: "Only the finest materials sourced from Italy and France"
    },
    {
      icon: TrendingUp,
      title: "Trendsetting Style",
      description: "Ahead of the curve with seasonal collections"
    },
    {
      icon: Globe,
      title: "Global Fashion",
      description: "Shipping to over 50 countries worldwide"
    }
  ];

  return (
    <section id="about" className="py-24 bg-brand-dark text-white">
      <div className="max-w-ultra mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="montserrat font-black text-4xl md:text-5xl">
            ABOUT GLAM GARMENTS
          </h2>
          <p className="playfair italic text-xl text-white/60 mt-4">
            Crafting excellence since 2010
          </p>
        </motion.div>

        {/* Stats Counters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center p-8 border border-white/10 rounded-sm"
          >
            <p className="montserrat font-black text-6xl md:text-7xl text-brand-red">
              {customers.toLocaleString()}+
            </p>
            <p className="inter text-white/60 uppercase tracking-widest mt-4">
              Happy Customers
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-center p-8 border border-white/10 rounded-sm"
          >
            <p className="montserrat font-black text-6xl md:text-7xl text-brand-orange">
              {designs.toLocaleString()}+
            </p>
            <p className="inter text-white/60 uppercase tracking-widest mt-4">
              Fashion Designs
            </p>
          </motion.div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group p-8 bg-white/5 hover:bg-white/10 transition-colors rounded-sm"
            >
              <feature.icon className="w-12 h-12 text-brand-red mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="montserrat font-bold text-xl mb-4">
                {feature.title}
              </h3>
              <p className="inter text-white/60 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutStats;
