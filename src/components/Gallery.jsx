import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const GALLERY_IMAGES = [
  {
    src: '/gallery_meeting.png',
    title: 'Financial Review Chamber',
    category: 'Executive Meetings',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/gallery_hall.png',
    title: 'DCCB Central Branch',
    category: 'Banking Infrastructure',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/gallery_award.png',
    title: 'Cooperative Service Honor',
    category: 'Awards & Recognitions',
    aspect: 'aspect-[1/1]',
  },
  {
    src: '/gallery_office.png',
    title: 'Policy Archive Office',
    category: 'Leadership & Records',
    aspect: 'aspect-[4/3]',
  },
];

export default function Gallery() {
  const [activeImage, setActiveImage] = useState(null);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 30 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="gallery" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto mb-20">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-3 block">
            Media Archive
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal">
            Institutional Gallery
          </h2>
          <p className="text-sm text-brand-gray mt-4">
            A visual record of conferences, office chambers, and awards validating decades of dedication.
          </p>
        </div>

        {/* Masonry Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="columns-1 md:columns-2 gap-8 space-y-8"
        >
          {GALLERY_IMAGES.map((img, idx) => (
            <motion.div
              key={idx}
              variants={itemVariants}
              onClick={() => setActiveImage(img)}
              className={`break-inside-avoid w-full relative bg-brand-beige border border-brand-border rounded-[4px] overflow-hidden group cursor-pointer shadow-premium shadow-premium-hover ${img.aspect}`}
            >
              {/* Grayscale image */}
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover filter grayscale transition-all duration-[800ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:filter-none group-hover:scale-105"
              />

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-brand-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
                <span className="text-[10px] font-bold uppercase tracking-widest text-white/80 mb-2">
                  {img.category}
                </span>
                <h3 className="text-xl font-serif text-white flex items-center justify-between">
                  {img.title}
                  <ZoomIn size={18} className="text-white/85" />
                </h3>
              </div>

              {/* Static overlay for mobile touch */}
              <div className="absolute top-4 right-4 p-2 bg-white/70 backdrop-blur-sm border border-brand-border rounded-[2px] block md:hidden pointer-events-none">
                <ZoomIn size={14} className="text-brand-charcoal" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Lightbox Modal */}
        <AnimatePresence>
          {activeImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveImage(null)}
              className="fixed inset-0 bg-brand-charcoal/95 z-[100] flex items-center justify-center p-6 backdrop-blur-sm"
            >
              <button
                onClick={() => setActiveImage(null)}
                className="absolute top-6 right-6 text-white/80 hover:text-white p-2 border border-white/20 hover:border-white transition-colors duration-300"
                aria-label="Close lightbox"
              >
                <X size={24} />
              </button>

              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                onClick={(e) => e.stopPropagation()}
                className="max-w-4xl w-full flex flex-col items-center gap-4"
              >
                <div className="bg-white p-2 border border-brand-border rounded-[2px] shadow-2xl w-full">
                  <img
                    src={activeImage.src}
                    alt={activeImage.title}
                    className="w-full h-auto max-h-[75vh] object-contain rounded-[2px]"
                  />
                </div>
                
                <div className="text-center text-white/90">
                  <span className="text-[10px] uppercase tracking-widest text-brand-accent font-semibold block mb-1">
                    {activeImage.category}
                  </span>
                  <h4 className="text-xl font-serif">
                    {activeImage.title}
                  </h4>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
