import { motion } from 'framer-motion';
import { Mail, MapPin, Phone, Send, Globe, Heart } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Globe, href: '#', label: 'Website' },
    { icon: Send, href: '#', label: 'Newsletter' },
    { icon: Heart, href: '#', label: 'Favorites' },
  ];

  const footerLinks = {
    Shop: ['New Arrivals', 'Best Sellers', 'Sale', 'Gift Cards'],
    Help: ['Shipping', 'Returns', 'FAQ', 'Contact Us'],
    Company: ['About', 'Careers', 'Press', 'Sustainability'],
    Legal: ['Privacy', 'Terms', 'Cookie Policy'],
  };

  return (
    <footer id="contact" className="bg-brand-dark text-white pt-20 pb-8">
      <div className="max-w-ultra mx-auto px-8">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <motion.a
              href="#"
              className="text-3xl font-black montserrat tracking-tighter inline-block"
              whileHover={{ scale: 1.02 }}
            >
              GLAM<span className="text-brand-red">GARMENTS</span>
            </motion.a>
            <p className="inter text-white/60 mt-6 max-w-sm">
              Defining luxury fashion with timeless elegance and modern sophistication. 
              Every piece tells a story of craftsmanship and excellence.
            </p>
            
            {/* Contact Info */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center gap-3 text-white/60 inter">
                <MapPin size={18} className="text-brand-red" />
                <span>123 Fashion Avenue, New York, NY 10001</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 inter">
                <Phone size={18} className="text-brand-red" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-white/60 inter">
                <Mail size={18} className="text-brand-red" />
                <span>hello@glamgarments.com</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-8">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-brand-red transition-colors"
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="montserrat font-bold text-lg mb-6">{title}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="inter text-white/60 hover:text-white transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/10 pt-12 mb-12">
          <div className="max-w-xl mx-auto text-center">
            <h3 className="montserrat font-bold text-2xl mb-4">
              JOIN THE EXCLUSIVE LIST
            </h3>
            <p className="inter text-white/60 mb-6">
              Subscribe for early access to new collections and exclusive offers
            </p>
            <form className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/10 border border-white/20 rounded-full inter text-white placeholder:text-white/40 focus:outline-none focus:border-brand-red"
              />
              <motion.button
                type="submit"
                className="px-8 py-4 bg-brand-red rounded-full montserrat font-bold uppercase tracking-wider hover:bg-brand-orange transition-colors"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Subscribe
              </motion.button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="inter text-white/40 text-sm">
            © 2024 Glam Garments. All rights reserved.
          </p>
          <p className="inter text-white/40 text-sm flex items-center gap-2">
            Crafted with <span className="text-brand-red">♥</span> for fashion lovers
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
