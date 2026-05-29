import { motion } from 'framer-motion';

const PHILOSOPHIES = [
  {
    quote: "Banking is built on trust. Without it, financial structures cannot endure.",
    author: "On Trust"
  },
  {
    quote: "Leadership grows through service. True authority is earned by serving those you lead.",
    author: "On Leadership"
  },
  {
    quote: "Cooperation strengthens communities. Financial networks should support, not exploit.",
    author: "On Cooperation"
  }
];

export default function Philosophy() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="py-28 md:py-36 px-6 md:px-12 lg:px-20 bg-white border-b border-brand-border">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-20 text-center"
        >
          {PHILOSOPHIES.map((phi, idx) => (
            <motion.div 
              key={idx}
              variants={textVariants}
              className="flex flex-col items-center"
            >
              {/* Elegant quote icon representation */}
              <span className="font-serif text-5xl md:text-6xl text-brand-accent/20 select-none leading-none mb-4">
                &ldquo;
              </span>

              <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif italic text-brand-charcoal leading-relaxed max-w-3xl">
                {phi.quote}
              </h2>

              <div className="flex items-center gap-3 mt-6">
                <span className="h-[1px] w-6 bg-brand-accent" />
                <span className="text-[10px] tracking-[0.25em] uppercase text-brand-accent font-semibold">
                  {phi.author}
                </span>
                <span className="h-[1px] w-6 bg-brand-accent" />
              </div>

              {idx < PHILOSOPHIES.length - 1 && (
                <div className="w-12 h-[1px] bg-brand-border mt-20" />
              )}
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
