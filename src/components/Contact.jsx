import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

const Linkedin = ({ size = 24, strokeWidth = 2, className = "" }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth={strokeWidth} 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={`lucide lucide-linkedin ${className}`}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

export default function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    alert('Thank you for your message. Sreenivasa Rao will respond to you shortly.');
    e.target.reset();
  };

  const revealVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 lg:px-20 bg-brand-beige">
      <div className="max-w-7xl mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Info */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold tracking-[0.2em] uppercase text-brand-accent mb-4 block">
              Connect
            </span>
            <h2 className="text-3xl md:text-4xl font-serif text-brand-charcoal mb-6">
              Establish Contact
            </h2>
            <p className="text-sm text-brand-gray leading-relaxed mb-12 max-w-sm">
              For professional inquiries, cooperative banking consultations, union coordination, or speaking engagements.
            </p>

            <div className="space-y-8">
              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-brand-border text-brand-accent rounded-[2px]">
                  <Mail size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gray font-semibold block">
                    Direct Email
                  </span>
                  <a 
                    href="mailto:sucharan24@gmail.com" 
                    className="text-base text-brand-charcoal hover:text-brand-accent font-serif mt-1 block transition-colors duration-300"
                  >
                    sucharan24@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-brand-border text-brand-accent rounded-[2px]">
                  <Phone size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gray font-semibold block">
                    Mobile
                  </span>
                  <span className="text-base text-brand-charcoal font-serif mt-1 block">
                    +91 8985271776
                  </span>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-brand-border text-brand-accent rounded-[2px]">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gray font-semibold block">
                    Head Office Location
                  </span>
                  <span className="text-base text-brand-charcoal font-serif mt-1 block leading-relaxed">
                    SPSR Nellore District Cooperative Central Bank (DCCB)<br />
                    Nellore, Andhra Pradesh, India
                  </span>
                </div>
              </div>

              {/* LinkedIn */}
              {/* <div className="flex items-start gap-4">
                <div className="p-3 bg-white border border-brand-border text-brand-accent rounded-[2px]">
                  <Linkedin size={18} strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-[10px] uppercase tracking-widest text-brand-gray font-semibold block">
                    LinkedIn Network
                  </span>
                  <a 
                    href="https://linkedin.com" 
                    target="_blank"
                    rel="noreferrer"
                    className="text-base text-brand-charcoal hover:text-brand-accent font-serif mt-1 block transition-colors duration-300"
                  >
                    linkedin.com/in/c-sreenivasa-rao-dccb
                  </a>
                </div>
              </div> */}
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={revealVariants}
            className="lg:col-span-7 bg-white border border-brand-border p-10 rounded-[4px] shadow-premium"
          >
            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Name */}
                <div className="flex flex-col">
                  <label htmlFor="name" className="text-[10px] uppercase tracking-widest text-brand-gray font-bold mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    placeholder="e.g. Srikanth Rao"
                    className="bg-brand-beige/50 border border-brand-border focus:border-brand-accent focus:bg-white rounded-[2px] px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-border focus:outline-none transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col">
                  <label htmlFor="email" className="text-[10px] uppercase tracking-widest text-brand-gray font-bold mb-2">
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    placeholder="e.g. srikanth@example.com"
                    className="bg-brand-beige/50 border border-brand-border focus:border-brand-accent focus:bg-white rounded-[2px] px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-border focus:outline-none transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col">
                <label htmlFor="subject" className="text-[10px] uppercase tracking-widest text-brand-gray font-bold mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  required
                  placeholder="Inquiry regarding agricultural credit policies"
                  className="bg-brand-beige/50 border border-brand-border focus:border-brand-accent focus:bg-white rounded-[2px] px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-border focus:outline-none transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col">
                <label htmlFor="message" className="text-[10px] uppercase tracking-widest text-brand-gray font-bold mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  placeholder="Detail your request or inquiry here..."
                  className="bg-brand-beige/50 border border-brand-border focus:border-brand-accent focus:bg-white rounded-[2px] px-4 py-3 text-sm text-brand-charcoal placeholder:text-brand-border focus:outline-none transition-all duration-300 resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 py-4 bg-brand-charcoal text-white hover:bg-brand-accent text-xs font-semibold uppercase tracking-widest transition-all duration-300 rounded-[2px] shadow-premium"
              >
                Send Message <Send size={14} />
              </button>
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
