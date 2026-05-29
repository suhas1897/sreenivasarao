import { motion } from 'framer-motion';

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const imageVariants = {
    hidden: { opacity: 0, scale: 1.05 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-24 pb-16 px-6 md:px-12 lg:px-20 overflow-hidden bg-brand-beige">
      {/* Background Decorative Accent Line */}
      <div className="absolute top-0 right-[40%] w-[1px] h-full bg-brand-border/40 pointer-events-none hidden lg:block" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left order-2 lg:order-1"
        >
          {/* Executive Badge */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 mb-6">
            <span className="h-[1px] w-8 bg-brand-accent" />
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent">
              Chief Manager • DCCB • APCCBEA Treasurer
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-brand-charcoal leading-[1.1] mb-6 tracking-tight"
          >
            From Clerk <br />
            <span className="italic font-normal text-brand-accent">to</span> Chief Manager
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="text-base md:text-lg text-brand-gray font-normal leading-relaxed max-w-xl mb-10"
          >
            <strong className="text-brand-charcoal font-semibold">CHALAMCHARLA SREENIVASA RAO</strong> has dedicated decades of service to cooperative banking, steering financial governance, advocating for employee welfare, and building institutional public trust.
          </motion.p>

          {/* Buttons */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 items-center w-full sm:w-auto">
            <button
              onClick={() => scrollToSection('journey')}
              className="px-8 py-4 bg-brand-charcoal text-white hover:bg-brand-accent text-xs font-semibold uppercase tracking-widest transition-all duration-300 shadow-premium"
            >
              View Journey
            </button>
            <button
              onClick={() => scrollToSection('leadership')}
              className="px-8 py-4 border border-brand-border bg-white text-brand-charcoal hover:border-brand-accent hover:text-brand-accent text-xs font-semibold uppercase tracking-widest transition-all duration-300"
            >
              Leadership & Service
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side: Portrait Image */}
        <div className="lg:col-span-5 flex justify-center order-1 lg:order-2">
          <motion.div
            variants={imageVariants}
            initial="hidden"
            animate="visible"
            className="relative w-full max-w-[380px] lg:max-w-none aspect-[4/5] rounded-[4px] overflow-hidden bg-brand-border shadow-premium border border-brand-border group"
          >
            {/* Soft decorative shadow overlay */}
            <div className="absolute inset-0 bg-brand-charcoal/5 pointer-events-none mix-blend-multiply" />
            
            {/* The grayscale to color portrait */}
            <img
              src="/profile.png"
              alt="Chalamcharla Sreenivasa Rao"
              className="w-full h-full object-cover filter grayscale transition-all duration-[1000ms] cubic-bezier(0.16, 1, 0.3, 1) group-hover:filter-none group-hover:scale-[1.03]"
            />
            
            {/* Elegant corner highlights */}
            <div className="absolute top-4 left-4 w-3 h-3 border-t border-l border-white/40 pointer-events-none" />
            <div className="absolute top-4 right-4 w-3 h-3 border-t border-r border-white/40 pointer-events-none" />
            <div className="absolute bottom-4 left-4 w-3 h-3 border-b border-l border-white/40 pointer-events-none" />
            <div className="absolute bottom-4 right-4 w-3 h-3 border-b border-r border-white/40 pointer-events-none" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
