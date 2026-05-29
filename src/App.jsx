import { useEffect } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Timeline from './components/Timeline';
import Leadership from './components/Leadership';
import UnionCooperative from './components/UnionCooperative';
import Philosophy from './components/Philosophy';
import ThoughtLeadership from './components/ThoughtLeadership';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

import 'lenis/dist/lenis.css'; // Import default Lenis styling

export default function App() {
  // Initialize Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen bg-brand-beige selection:bg-brand-accent selection:text-white overflow-x-hidden">
      {/* Sticky Blur Navbar */}
      <Navbar />

      {/* Main Presentation Sections */}
      <main>
        <Hero />
        <About />
        <Timeline />
        <Leadership />
        <UnionCooperative />
        <Philosophy />
        <ThoughtLeadership />
        <Gallery />
        <Contact />
      </main>

      {/* Legacy Footer */}
      <Footer />
    </div>
  );
}
