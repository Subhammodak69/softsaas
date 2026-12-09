import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

function useScrollEffects() {
  const [hidden, setHidden] = useState(false);
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      setHidden(currentY > lastY && currentY > 120);
      lastY = currentY;
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height > 0 ? (currentY / height) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return { hidden, progress };
}

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const { hidden, progress } = useScrollEffects();
  const links = ['Home', 'Services', 'Projects', 'Pricing', 'Contact'];
  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <motion.nav className={`navbar ${hidden ? 'nav-hidden' : ''}`} initial={{ y: -80 }} animate={{ y: 0 }}>
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span><span>SoftSaas</span>
        </Link>
        <div className="nav-links">
          {links.map((link) => <a key={link} href={`#${link.toLowerCase()}`}>{link}</a>)}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <a className="button button-small" href="#contact">Hire Us <FiArrowRight /></a>
          <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><FiMenu /></button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: '-100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '-100%' }}>
            <button className="menu-close" onClick={() => setOpen(false)} aria-label="Close menu"><FiX /></button>
            <div className="mobile-links">
              {links.map((link, i) => <motion.a key={link} href={`#${link.toLowerCase()}`} onClick={() => setOpen(false)} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}>{link}<FiArrowUpRight /></motion.a>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
