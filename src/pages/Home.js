import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Hero, Stats, Services, Projects, Process, Pricing, Contact } from '../components/sections/HomeSections';
import testimonials from '../data/testimonials.json';
import { FiArrowRight } from 'react-icons/fi';
import { Link } from 'react-router-dom';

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
      <Link className="sticky-mobile-cta" to="/contact/">Get a Quote <FiArrowRight /></Link>
    </>
  );
}
