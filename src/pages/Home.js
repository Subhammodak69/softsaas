import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Hero, Stats, Services, Projects, Process, Pricing, Contact } from '../components/sections/HomeSections';
import testimonials from '../data/testimonials.json';
import { FiArrowRight } from 'react-icons/fi';

export default function Home({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main>
        <Hero /><Stats /><Services /><Projects /><Process /><Pricing />
        {testimonials.length > 0 && <section />}
        <Contact />
      </main>
      <Footer />
      <a className="sticky-mobile-cta" href="#contact">Get a Quote <FiArrowRight /></a>
    </>
  );
}
