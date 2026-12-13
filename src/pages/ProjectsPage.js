import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { Projects } from '../components/sections/HomeSections';

export default function ProjectsPage({ theme, toggleTheme }) {
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="projects-page"><Projects /></main>
      <Footer />
    </>
  );
}
