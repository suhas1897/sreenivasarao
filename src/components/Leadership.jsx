import { motion } from 'framer-motion';
import { Landmark, TrendingUp, Compass, HeartHandshake, Eye, Award } from 'lucide-react';

const LEADERSHIP_AREAS = [
  {
    icon: Landmark,
    title: 'Banking Leadership',
    description: 'Ensuring operational compliance and financial stability across SPSR Nellore DCCB branches, aligning services with national guidelines.',
  },
  {
    icon: TrendingUp,
    title: 'Rural Development',
    description: 'Facilitating microcredit options and agricultural crop loans, providing vital financial support to rural farming operations.',
  },
  {
    icon: Compass,
    title: 'Team Mentorship',
    description: 'Fostering a culture of learning and professional integrity, training junior officers to assume future administrative roles.',
  },
  {
    icon: Eye,
    title: 'Financial Governance',
    description: 'Implementing thorough budget reviews and risk metrics to manage public assets and ensure balance-sheet compliance.',
  },
  {
    icon: HeartHandshake,
    title: 'Cooperative Banking',
    description: 'Promoting local community ownership structures and securing democratic participation for cooperative bank members.',
  },
  {
    icon: Award,
    title: 'Employee Welfare',
    description: 'Serving as an advocate for worker rights, representing officer interests, and securing fair wage frameworks.',
  },
];

export default function Leadership() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="leadership" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="max-w-xl mb-16">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-3 block">
            Leadership Pillars
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal">
            Governance & Institutional Service
          </h2>
          <p className="text-sm text-brand-gray mt-4 leading-relaxed">
            Demonstrating operational control and a commitment to rural progress across six core domains.
          </p>
        </div>

        {/* Leadership Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {LEADERSHIP_AREAS.map((area, idx) => {
            const Icon = area.icon;
            return (
              <motion.div
                key={idx}
                variants={cardVariants}
                className="bg-white border border-brand-border p-8 rounded-[4px] shadow-premium shadow-premium-hover flex flex-col justify-between items-start h-full group"
              >
                <div className="w-full">
                  {/* Icon and Accent Line */}
                  <div className="flex items-center justify-between mb-8">
                    <div className="p-3 bg-brand-beige border border-brand-border text-brand-accent rounded-[2px] transition-colors group-hover:bg-brand-accent group-hover:text-white duration-300">
                      <Icon size={22} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] tracking-widest text-brand-border group-hover:text-brand-accent/50 font-bold font-sans transition-colors duration-300">
                      0{idx + 1}
                    </span>
                  </div>

                  <h3 className="text-xl font-serif text-brand-charcoal mb-3 transition-colors duration-300 group-hover:text-brand-accent">
                    {area.title}
                  </h3>
                  
                  <p className="text-sm text-brand-gray leading-relaxed mb-6">
                    {area.description}
                  </p>
                </div>

                <div className="w-full h-[1px] bg-brand-border/60 group-hover:bg-brand-accent/30 transition-colors duration-300 mt-auto" />
              </motion.div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}
