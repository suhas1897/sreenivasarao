import { motion } from 'framer-motion';
import { Award, Briefcase, FileCheck, CheckCircle } from 'lucide-react';

export default function UnionCooperative() {
  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-brand-beige border-b border-brand-border overflow-hidden relative">
      {/* Subtle background decorative shapes */}
      <div className="absolute top-[20%] right-[-10%] w-[400px] h-[400px] border border-brand-border/40 rounded-full pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-15%] w-[500px] h-[500px] border border-brand-border/40 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto relative">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={revealVariants}
          className="text-center max-w-xl mx-auto mb-20"
        >
          <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-3 block">
            Institutional Presence
          </span>
          <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal">
            Union Leadership & Cooperative Voice
          </h2>
          <p className="text-sm text-brand-gray mt-4">
            Securing employee rights and driving structural progress in regional and national banking councils.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-stretch">
          
          {/* APCCBEA Treasurer Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-brand-border p-10 rounded-[4px] shadow-premium flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-brand-beige border border-brand-border text-brand-accent rounded-[2px]">
                  <Briefcase size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold tracking-widest text-brand-accent uppercase block">
                    Union Leadership
                  </span>
                  <h3 className="text-2xl font-serif text-brand-charcoal mt-1">
                    APCCBEA Treasurer
                  </h3>
                </div>
              </div>

              <p className="text-sm text-brand-gray leading-relaxed mb-8">
                Serving as the Treasurer of the <strong className="text-brand-charcoal font-semibold">Andhra Pradesh Cooperative Central Bank Employees Association (APCCBEA)</strong>. Directs financial resources, aligns operational funds, and spearheads wage settlements to protect and advance worker rights.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-accent mt-0.5 shrink-0" />
                  <span className="text-xs text-brand-gray leading-relaxed">
                    Lead negotiations for district-level wage agreements, balancing budgets with staff security.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-accent mt-0.5 shrink-0" />
                  <span className="text-xs text-brand-gray leading-relaxed">
                    Audits and coordinates union asset allocation, maintaining complete operational transparency.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-accent mt-0.5 shrink-0" />
                  <span className="text-xs text-brand-gray leading-relaxed">
                    Maintains clear lines of communication between employee representatives and senior bank management.
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-brand-border mt-8 pt-6 flex justify-between items-center text-[10px] tracking-widest text-brand-gray uppercase font-semibold">
              <span>Employee Welfare</span>
              <span className="text-brand-accent">Andhra Pradesh State</span>
            </div>
          </motion.div>

          {/* National Cooperative Banking Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white border border-brand-border p-10 rounded-[4px] shadow-premium flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-4 mb-8">
                <div className="p-4 bg-brand-beige border border-brand-border text-brand-accent rounded-[2px]">
                  <Award size={24} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] font-semibold tracking-widest text-brand-accent uppercase block">
                    National Ecosystem
                  </span>
                  <h3 className="text-2xl font-serif text-brand-charcoal mt-1">
                    Ecosystem Voting Member
                  </h3>
                </div>
              </div>

              <p className="text-sm text-brand-gray leading-relaxed mb-8">
                Participates actively in key committees within the <strong className="text-brand-charcoal font-semibold">All India Cooperative Banking Network</strong>. Holds voting privileges in state-level elections and contributes to policy updates governing regional cooperative banks.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-accent mt-0.5 shrink-0" />
                  <span className="text-xs text-brand-gray leading-relaxed">
                    Votes on regulatory reforms to align cooperative bank operations with RBI and NABARD standards.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-accent mt-0.5 shrink-0" />
                  <span className="text-xs text-brand-gray leading-relaxed">
                    Advocates for increased capitalization and modern digital integration in district-level credit networks.
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle size={16} className="text-brand-accent mt-0.5 shrink-0" />
                  <span className="text-xs text-brand-gray leading-relaxed">
                    Secures stronger representations for cooperative structures at national banking summits.
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-brand-border mt-8 pt-6 flex justify-between items-center text-[10px] tracking-widest text-brand-gray uppercase font-semibold">
              <span>National Representation</span>
              <span className="text-brand-accent">All India Network</span>
            </div>
          </motion.div>

        </div>

        {/* Separator / Quote Accent */}
        <div className="mt-20 flex justify-center items-center gap-4">
          <div className="h-[1px] w-20 bg-brand-border" />
          <span className="font-serif italic text-brand-accent text-lg">Defending rights, serving depositors</span>
          <div className="h-[1px] w-20 bg-brand-border" />
        </div>
      </div>
    </section>
  );
}
