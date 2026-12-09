import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Services } from '../components/sections/HomeSections';

export default function ServicesPage({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main><Services /></main>
      <Footer />
    </>
  );
}
