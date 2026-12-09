import { Link } from 'react-router-dom';
import { FiArrowRight, FiGithub, FiMapPin } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import site from '../../data/site.json';

export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <Link className="brand" to="/"><span className="brand-mark">S</span><span>SoftSaas</span></Link>
        <p>Independent digital team crafting useful, beautiful products.<span className="footer-address"><FiMapPin /> {site.address.locality}, {site.address.city} {site.address.postalCode}</span></p>
        <div className="socials">
          {site.social.githubProfiles.map((profile) => {
            const member = site.team.find((teamMember) => teamMember.name === profile.name);
            const whatsappUrl = member
              ? `https://wa.me/${member.phone.replace(/\D/g, '')}?text=${encodeURIComponent(`Hi ${profile.name}, I found your profile on the SoftSaas website and would like to discuss a project.`)}`
              : null;
            return (
              <div className="social-profile" key={profile.url}>
                <a href={profile.url} aria-label={`${profile.name} on GitHub`} title={`${profile.name} on GitHub`} target="_blank" rel="noreferrer">
                  <FiGithub />
                </a>
                {whatsappUrl && (
                  <a className="whatsapp-link" href={whatsappUrl} aria-label={`Message ${profile.name} on WhatsApp`} title={`WhatsApp ${profile.name}`} target="_blank" rel="noreferrer">
                    <FaWhatsapp />
                  </a>
                )}
              </div>
            );
          })}
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} SoftSaas. All rights reserved.</span>
        <Link to="/" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <FiArrowRight /></Link>
      </div>
    </footer>
  );
}
