import { Link } from 'react-router-dom';
import { FiArrowRight, FiGithub, FiLinkedin, FiInstagram, FiMapPin } from 'react-icons/fi';
import site from '../../data/site.json';

export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <Link className="brand" to="/"><span className="brand-mark">S</span><span>SoftSaas</span></Link>
        <p>Independent digital team crafting useful, beautiful products.<span className="footer-address"><FiMapPin /> {site.address.locality}, {site.address.city} {site.address.postalCode}</span></p>
        <div className="socials">
          <a href={site.social.github} aria-label="GitHub"><FiGithub /></a>
          <a href={site.social.linkedin} aria-label="LinkedIn"><FiLinkedin /></a>
          <a href={site.social.instagram} aria-label="Instagram"><FiInstagram /></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SoftSaas. All rights reserved.</span>
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <FiArrowRight /></Link>
      </div>
    </footer>
  );
}
