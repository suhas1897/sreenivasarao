import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const TIMELINE_EVENTS = [
  {
    role: 'Clerk',
    period: 'Early Career Foundation',
    story: 'The entry point to cooperative banking. Handled cash operations, ledger balances, and basic ledger processing, developing a fundamental understanding of everyday banking needs.',
    impact: 'Learned operational discipline and gained direct insight into the financial needs of rural depositors and local merchants.',
  },
  {
    role: 'Staff Assistant',
    period: 'Operational Specialization',
    story: 'Assumed additional clerical and audit validation duties. Guided audit procedures, verified branch logs, and coordinated with cooperative credit inspectors.',
    impact: 'Strengthened analytical skills and gained exposure to regulatory compliance and branch bookkeeping.',
  },
  {
    role: 'Assistant Manager',
    period: 'Management Transition',
    story: 'Promoted to supervise credit distribution, loan sanctions, and branch staff. Supervised daily operations, implemented safety audit standards, and analyzed creditworthiness.',
    impact: 'Transitioned from operational support to leadership, directly managing customer service standards and compliance.',
  },
  {
    role: 'Branch Manager',
    period: 'Strategic Regional Governance',
    story: 'Directed full branch management, regional deposit collections, and rural agricultural lending programs. Bridged the bank with rural farming communities.',
    impact: 'Managed risk metrics, boosted branch profitability, and established a reputation for community trust and public service.',
  },
  {
    role: 'Chief Manager',
    period: 'Executive Leadership (Current)',
    story: 'Directs institutional policy, major credits, audit teams, and employee welfare at SPSR Nellore DCCB. Acts as a key voice in regional and state-level cooperative associations.',
    impact: 'Maintains financial discipline across the district bank, mentors the next generation of staff, and defends employee rights.',
  },
];

export default function Timeline() {
  const containerRef = useRef(null);
  
  // Track scroll inside the timeline container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  // Animate line height based on scroll progress
  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section id="journey" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-brand-beige" ref={containerRef}>
      <div className="max-w-5xl mx-auto">
        
        {/* Title */}
        <div className="text-center mb-20">
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-3 block">
            Career Evolution
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal">
            The Journey of Dedication
          </h2>
          <p className="text-sm text-brand-gray mt-4 max-w-md mx-auto">
            From the front desk to executive chambers, a chronological walkthrough of decades in cooperative banking.
          </p>
        </div>

        {/* Timeline Container */}
        <div className="relative pl-8 md:pl-0">
          
          {/* Vertical Center Line (Desktop) / Left Line (Mobile) */}
          <div className="absolute left-[8px] md:left-1/2 top-0 bottom-0 w-[1px] bg-brand-border -translate-x-1/2 pointer-events-none">
            {/* Animated Progress Line */}
            <motion.div 
              style={{ height: lineHeight }}
              className="absolute top-0 left-0 w-full bg-brand-accent origin-top"
            />
          </div>

          {/* Timeline Cards */}
          <div className="space-y-16 relative">
            {TIMELINE_EVENTS.map((event, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div 
                  key={idx}
                  className={`flex flex-col md:flex-row items-start md:items-center justify-between md:gap-12 w-full ${
                    isEven ? 'md:flex-row-reverse' : ''
                  }`}
                >
                  {/* Left Side (Desktop: Empty or Card depending on index) */}
                  <div className="w-full md:w-[45%] hidden md:block" />

                  {/* Dot on line */}
                  <div className="absolute left-[8px] md:left-1/2 top-3 w-4 h-4 rounded-full border border-brand-border bg-brand-beige -translate-x-1/2 z-10 flex items-center justify-center">
                    <motion.div 
                      initial={{ scale: 0 }}
                      whileInView={{ scale: 1 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ delay: 0.1, duration: 0.4 }}
                      className="w-1.5 h-1.5 rounded-full bg-brand-accent"
                    />
                  </div>

                  {/* Content Card (Right/Left side) */}
                  <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="w-full md:w-[45%] bg-white border border-brand-border p-8 rounded-[4px] shadow-premium shadow-premium-hover relative"
                  >
                    {/* Editorial Badge */}
                    <div className="flex items-center justify-between mb-4 border-b border-brand-border pb-3">
                      <span className="text-[10px] uppercase tracking-widest text-brand-accent font-semibold">
                        Step {idx + 1}
                      </span>
                      <span className="text-xs text-brand-gray font-medium font-sans">
                        {event.period}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-serif text-brand-charcoal mb-4">
                      {event.role}
                    </h3>
                    
                    <p className="text-sm text-brand-gray leading-relaxed mb-4">
                      {event.story}
                    </p>

                    <div className="bg-brand-beige/50 border-l-2 border-brand-accent p-3 rounded-r-[2px]">
                      <span className="text-xs italic text-brand-charcoal font-serif block">
                        &ldquo;{event.impact}&rdquo;
                      </span>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
