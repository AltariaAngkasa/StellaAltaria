import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function App() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // durasi animasi (ms)
      once: true,     // hanya animasi sekali (tidak berulang)
      easing: 'ease-out-cubic',
    });
  }, []);

  return (
    <div className="min-h-screen font-sans bg-stellaria text-white">
      <Navbar />
      <main className="max-w-6xl mx-auto px-6 lg:px-8 space-y-24">
        <section data-aos="fade-up">
          <Hero />
        </section>

        <section data-aos="fade-right">
          <About />
        </section>

        <section data-aos="zoom-in-up">
          <Services />
        </section>

        <section data-aos="fade-up">
          <Contact />
        </section>
      </main>
      <footer data-aos="fade-up">
        <Footer />
      </footer>
    </div>
  );
}
