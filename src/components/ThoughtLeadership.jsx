import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const ARTICLES = [
  {
    title: 'Lessons from Cooperative Banking: Community as the Collateral',
    category: 'Finance & Society',
    excerpt: 'An analysis of why cooperative banking models survive financial crises better than commercial institutions, emphasizing local relations and mutual guarantee structures.',
    readTime: '6 min read',
    date: 'May 2026',
    featured: true
  },
  {
    title: 'Leadership Through Service: Rising from the Ranks',
    category: 'Executive Ethics',
    excerpt: 'Reflecting on a 30-year journey from a branch Clerk to Chief Manager, and why true authority must be earned by supporting your teams.',
    readTime: '4 min read',
    date: 'April 2026',
    featured: false
  },
  {
    title: 'Employee Welfare in the Digital Banking Era',
    category: 'Labor & Governance',
    excerpt: 'Addressing the delicate balance between automation and staff job security, advocating for training over replacement.',
    readTime: '7 min read',
    date: 'March 2026',
    featured: false
  },
  {
    title: 'Rural Banking Evolution: Mobilizing Credit for Farmers',
    category: 'Development Credit',
    excerpt: 'Examining the impact of primary agricultural credit societies (PACS) on farming yields, and why local microcredits remain critical.',
    readTime: '5 min read',
    date: 'January 2026',
    featured: false
  },
  {
    title: 'Institutional Trust: The Anchor of Public Funds',
    category: 'Governance & Audits',
    excerpt: 'How strict audit regulations, regular accounting, and community-level oversight prevent capital leakages and build depositor loyalty.',
    readTime: '8 min read',
    date: 'November 2025',
    featured: false
  }
];

export default function ThoughtLeadership() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  const featured = ARTICLES.find(a => a.featured);
  const others = ARTICLES.filter(a => !a.featured);

  return (
    <section id="thoughts" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-brand-beige border-b border-brand-border">
      <div className="max-w-7xl mx-auto">
        
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-3 block">
              Thought Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal">
              Articles & Perspectives
            </h2>
          </div>
          <p className="text-sm text-brand-gray max-w-sm leading-relaxed">
            Written records of observations, governance strategies, and notes on rural finance.
          </p>
        </div>

        {/* Articles Layout */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12"
        >
          
          {/* Featured Article - Big Editorial Layout */}
          {featured && (
            <motion.div 
              variants={itemVariants}
              className="lg:col-span-7 bg-white border border-brand-border p-10 rounded-[4px] shadow-premium shadow-premium-hover flex flex-col justify-between group cursor-pointer"
            >
              <div>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs font-semibold uppercase tracking-wider text-brand-accent">
                    {featured.category}
                  </span>
                  <span className="text-xs text-brand-gray">
                    {featured.date}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl font-serif text-brand-charcoal mb-4 group-hover:text-brand-accent transition-colors duration-300">
                  {featured.title}
                </h3>
                
                <p className="text-sm md:text-base text-brand-gray leading-relaxed mb-8">
                  {featured.excerpt}
                </p>
              </div>

              <div className="flex justify-between items-center border-t border-brand-border pt-6 mt-auto">
                <span className="text-xs text-brand-gray font-medium">
                  {featured.readTime}
                </span>
                <span className="inline-flex items-center gap-1 text-xs uppercase tracking-widest text-brand-charcoal group-hover:text-brand-accent font-semibold transition-all duration-300">
                  Read Article <ArrowUpRight size={14} />
                </span>
              </div>
            </motion.div>
          )}

          {/* List of Other Articles */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {others.map((art, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="bg-white border border-brand-border p-8 rounded-[4px] shadow-premium shadow-premium-hover group cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-accent">
                      {art.category}
                    </span>
                    <span className="text-[10px] text-brand-gray">
                      {art.date}
                    </span>
                  </div>

                  <h4 className="text-lg font-serif text-brand-charcoal mb-3 group-hover:text-brand-accent transition-colors duration-300">
                    {art.title}
                  </h4>

                  <p className="text-xs text-brand-gray leading-relaxed mb-4 line-clamp-2">
                    {art.excerpt}
                  </p>
                </div>

                <div className="flex justify-between items-center border-t border-brand-border/60 pt-4 mt-2">
                  <span className="text-[10px] text-brand-gray font-medium">
                    {art.readTime}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[10px] uppercase tracking-wider text-brand-charcoal group-hover:text-brand-accent font-bold transition-all duration-300">
                    Read <ArrowUpRight size={12} />
                  </span>
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
}
