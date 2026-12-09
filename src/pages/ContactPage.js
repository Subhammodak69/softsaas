import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Contact } from '../components/sections/HomeSections';

export default function ContactPage({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main><Contact /></main>
      <Footer />
    </>
  );
}
