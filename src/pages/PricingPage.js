import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Pricing } from '../components/sections/HomeSections';

export default function PricingPage({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main><Pricing /></main>
      <Footer />
    </>
  );
}
