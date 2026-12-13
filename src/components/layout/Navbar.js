import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiArrowRight, FiArrowUpRight, FiMenu, FiSun, FiMoon } from 'react-icons/fi';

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
  const location = useLocation();
  const navbarRef = useRef(null);
  const menuRef = useRef(null);
  const { hidden, progress } = useScrollEffects();
  useEffect(() => {
    if (!open) return undefined;
    const closeOnOutsideClick = (event) => {
      if (!navbarRef.current?.contains(event.target) && !menuRef.current?.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('pointerdown', closeOnOutsideClick);
    return () => document.removeEventListener('pointerdown', closeOnOutsideClick);
  }, [open]);
  const links = [
    ['Home', '/'],
    ['Services', '/services/'],
    ['Projects', '/projects/'],
    ['Pricing', '/pricing/'],
    ['Contact', '/contact/']
  ];
  const isActivePath = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path) || (path === '/projects/' && location.pathname.startsWith('/project/'));
  };
  return (
    <>
      <div className="scroll-progress" style={{ width: `${progress}%` }} />
      <motion.nav ref={navbarRef} className={`navbar ${hidden ? 'nav-hidden' : ''}`} initial={{ y: -80 }} animate={{ y: 0 }}>
        <Link className="brand" to="/" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span><span>SoftSaas</span>
        </Link>
        <div className="nav-links">
          {links.map(([label, path]) => <NavLink key={label} to={path} className={isActivePath(path) ? 'active' : ''}>{label}</NavLink>)}
        </div>
        <div className="nav-actions">
          <button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">
            {theme === 'dark' ? <FiSun /> : <FiMoon />}
          </button>
          <Link className="button button-small" to="/contact/">Hire Us <FiArrowRight /></Link>
          <button className="menu-button" onClick={() => setOpen((isOpen) => !isOpen)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-navigation"><FiMenu /></button>
        </div>
      </motion.nav>
      <AnimatePresence>
        {open && (
          <motion.div ref={menuRef} id="mobile-navigation" className="mobile-menu" initial={{ opacity: 0, y: '-100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '-100%' }}>
            <div className="mobile-links">
              {links.map(([label, path], i) => <motion.div key={label} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.05 }}><NavLink to={path} className={isActivePath(path) ? 'active' : ''} onClick={() => setOpen(false)}>{label}<FiArrowUpRight /></NavLink></motion.div>)}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
