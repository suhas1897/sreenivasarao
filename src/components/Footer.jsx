import { ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-brand-charcoal text-white/90 py-16 px-6 md:px-12 lg:px-20 border-t border-brand-charcoal">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Left Side: Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left">
          <span className="font-serif text-lg tracking-wide">
            CHALAMCHARLA SREENIVASA RAO
          </span>
          <span className="text-[10px] tracking-widest text-brand-accent uppercase mt-1.5 font-bold">
            Chief Manager • SPSR Nellore DCCB
          </span>
          <p className="text-xs text-white/50 italic font-serif mt-4 max-w-xs leading-relaxed">
            &ldquo;Built on trust, leadership, and decades of dedicated service.&rdquo;
          </p>
        </div>

        {/* Center: Copyright */}
        <div className="text-center text-[10px] uppercase tracking-[0.2em] text-white/40 font-medium">
          © {new Date().getFullYear()} C. Sreenivasa Rao. All rights reserved.
        </div>

        {/* Right Side: Back to top */}
        <button
          onClick={scrollToTop}
          className="p-4 border border-white/10 hover:border-brand-accent text-white/60 hover:text-white rounded-[2px] transition-all duration-300 group flex items-center gap-2 text-xs uppercase tracking-widest"
          aria-label="Scroll to top"
        >
          Back To Top <ArrowUp size={14} className="group-hover:-translate-y-0.5 transition-transform duration-300" />
        </button>

      </div>
    </footer>
  );
}
