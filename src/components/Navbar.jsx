import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'About', id: 'about' },
  { label: 'Journey', id: 'journey' },
  { label: 'Leadership', id: 'leadership' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Thoughts', id: 'thoughts' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);

      // Simple intersection observer logic for active states
      const sections = NAV_ITEMS.map(item => document.getElementById(item.id));
      let currentSection = '';

      for (const section of sections) {
        if (section) {
          const rect = section.getBoundingClientRect();
          // If the section occupies the upper-middle part of the viewport
          if (rect.top <= 120 && rect.bottom >= 120) {
            currentSection = section.id;
            break;
          }
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger initial run
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-brand-beige/80 backdrop-blur-md border-b border-brand-border py-4 shadow-sm' 
            : 'bg-transparent py-6 border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo & Name */}
          <div 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="flex items-center gap-3 cursor-pointer group"
          >
            {/* Cropped logo icon on mobile, full branding on desktop */}
            <div className="h-9 w-9 overflow-hidden shrink-0 sm:w-auto sm:overflow-visible">
              <img 
                src="/dccb-logo.png" 
                alt="SPSR Nellore DCCB Logo" 
                className="h-9 max-w-none sm:max-w-full object-left object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            
            {/* Responsive text branding */}
            <div className="hidden sm:flex flex-col">
              <span className="font-serif text-sm md:text-base font-semibold tracking-tight text-brand-charcoal leading-none">
                C. SREENIVASA RAO
              </span>
              <span className="text-[9px] md:text-[10px] text-brand-accent tracking-widest uppercase mt-0.5 font-medium">
                Chief Manager • DCCB
              </span>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="relative text-sm tracking-wide text-brand-gray hover:text-brand-charcoal transition-colors py-1 font-medium"
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute -bottom-1 left-0 right-0 h-[1px] bg-brand-accent"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
            
            {/* Primary Action Button */}
            <button
              onClick={() => scrollToSection('contact')}
              className="text-xs uppercase tracking-widest border border-brand-charcoal text-brand-charcoal hover:bg-brand-accent hover:border-brand-accent hover:text-white px-5 py-2.5 transition-all duration-300"
            >
              Get In Touch
            </button>
          </div>

          {/* Mobile Menu Icon */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-brand-charcoal hover:text-brand-accent transition-colors focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed top-[70px] left-0 w-full h-[calc(100vh-70px)] bg-brand-beige z-40 px-6 py-12 flex flex-col md:hidden"
          >
            <div className="flex flex-col gap-6 items-center justify-center flex-grow">
              {NAV_ITEMS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  onClick={() => scrollToSection(item.id)}
                  className={`font-serif text-3xl transition-colors ${
                    activeSection === item.id ? 'text-brand-accent' : 'text-brand-charcoal hover:text-brand-accent'
                  }`}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>

            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              onClick={() => scrollToSection('contact')}
              className="w-full text-center py-4 bg-brand-charcoal text-white uppercase text-xs tracking-widest hover:bg-brand-accent transition-colors"
            >
              Get In Touch
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
