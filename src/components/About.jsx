import { motion } from 'framer-motion';
import { Shield, Sparkles, Users, Award } from 'lucide-react';

const VALUES = [
  {
    icon: Shield,
    title: 'Integrity',
    description: 'Unwavering adherence to ethical principles, ensuring transparency and reliability in every financial decision.'
  },
  {
    icon: Sparkles,
    title: 'Consistency',
    description: 'Decades of dedicated daily service, proving that stable progress and steady growth form the base of institutional excellence.'
  },
  {
    icon: Users,
    title: 'Public Trust',
    description: 'Cooperative banking relies on the trust of local depositors. Fostering and protecting that bond is our primary duty.'
  },
  {
    icon: Award,
    title: 'Service',
    description: 'Prioritizing employee welfare, rural credit availability, and the empowerment of small cooperative members.'
  }
];

export default function About() {
  const scrollRevealVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-white border-y border-brand-border">
      <div className="max-w-7xl mx-auto">
        {/* Editorial Split Layout for Intro */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-24">
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollRevealVariants}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4 block">
              The Background
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal leading-tight">
              A Lifetime in <br />
              <span className="italic font-normal">Cooperative Banking</span>
            </h2>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollRevealVariants}
            className="lg:col-span-7 flex flex-col gap-6 text-brand-gray text-base md:text-lg leading-relaxed"
          >
            <p>
              For over three decades, Chalamcharla Sreenivasa Rao has worked to build and safeguard the cooperative banking network. Rising from the entry level position of <strong className="text-brand-charcoal font-medium">Clerk</strong>, his career is defined by discipline, hard work, and public service. Through years of direct interaction with depositors, farmers, and employee unions, he has built a deep understanding of financial governance.
            </p>
            <p>
              Now serving as the <strong className="text-brand-charcoal font-medium">Chief Manager</strong> at the Sri Potti Sriramulu Nellore District Cooperative Central Bank (DCCB), Sreenivasa Rao represents financial stability and cooperative ideals. His leadership extends beyond local branches, as he participates actively in national banking networks and represents employee welfare as the Treasurer of APCCBEA.
            </p>
          </motion.div>
        </div>

        {/* Section Divider */}
        <div className="h-[1px] w-full bg-brand-border mb-20" />

        {/* Leadership Values */}
        <div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={scrollRevealVariants}
            className="text-center max-w-xl mx-auto mb-16"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-3 block">
              Core Principles
            </span>
            <h3 className="text-2xl md:text-3xl font-serif text-brand-charcoal">
              Foundational Values of Leadership
            </h3>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          >
            {VALUES.map((val, idx) => {
              const IconComp = val.icon;
              return (
                <motion.div
                  key={idx}
                  variants={cardVariants}
                  className="bg-brand-beige border border-brand-border p-8 rounded-[4px] shadow-premium-hover flex flex-col items-start"
                >
                  <div className="p-3 bg-white border border-brand-border text-brand-accent mb-6 rounded-[2px]">
                    <IconComp size={20} strokeWidth={1.5} />
                  </div>
                  <h4 className="text-lg font-semibold text-brand-charcoal mb-3 font-serif">
                    {val.title}
                  </h4>
                  <p className="text-sm text-brand-gray leading-relaxed">
                    {val.description}
                  </p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
