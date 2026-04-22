import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      quote: "GLAM GARMENTS transformed my style",
      author: "Alexandra M.",
      role: "Fashion Editor",
      highlight: "transformed my style"
    },
    {
      quote: "The quality is absolutely exceptional",
      author: "Victoria S.",
      role: "Style Influencer",
      highlight: "absolutely exceptional"
    },
    {
      quote: "Pure luxury in every stitch",
      author: "Catherine R.",
      role: "Designer",
      highlight: "Pure luxury"
    }
  ];

  return (
    <section className="py-24 bg-brand-offwhite">
      <div className="max-w-ultra mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="montserrat font-black text-4xl md:text-5xl text-brand-dark">
            CLIENT STORIES
          </h2>
          <p className="playfair italic text-xl text-brand-dark/60 mt-4">
            Words from our distinguished clientele
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative p-8 bg-white shadow-lg hover:shadow-xl transition-shadow"
            >
              <Quote className="absolute top-6 left-6 w-12 h-12 text-brand-red/20" />
              
              <blockquote className="relative z-10 mt-8">
                <p className="inter text-lg leading-relaxed">
                  <span className="font-semibold text-brand-dark">"</span>
                  {testimonial.quote.split(testimonial.highlight).map((part, i, arr) => (
                    <span key={i}>
                      {part}
                      {i < arr.length - 1 && (
                        <span className="playfair italic text-brand-red font-semibold">
                          {testimonial.highlight}
                        </span>
                      )}
                    </span>
                  ))}
                  <span className="font-semibold text-brand-dark">"</span>
                </p>
              </blockquote>

              <div className="mt-8 pt-6 border-t border-brand-dark/10">
                <p className="montserrat font-bold text-brand-dark">{testimonial.author}</p>
                <p className="inter text-sm text-brand-dark/50 uppercase tracking-wider mt-1">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
