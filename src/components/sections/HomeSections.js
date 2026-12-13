import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiArrowRight, FiArrowUpRight, FiCode, FiPenTool, FiSmartphone, FiShoppingBag, FiLayers, FiLifeBuoy, FiMail, FiMapPin, FiPhone, FiExternalLink } from 'react-icons/fi';
import site from '../../data/site.json';
import projects from '../../data/projects.json';
import services from '../../data/services.json';
import PricingSection from './PricingSection';

const serviceIcons = { code: FiCode, design: FiPenTool, mobile: FiSmartphone, cart: FiShoppingBag, brand: FiLayers, support: FiLifeBuoy };

export function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><div className="eyebrow"><span /> {eyebrow}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

export function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="eyebrow"><span /> Independent digital team</div>
        <h1>We build <span className="gradient-text">digital experiences</span> that move brands forward.</h1>
        <p>{site.heroText}</p>
        <div className="hero-buttons"><Link className="button" to="/projects/">View Projects <FiArrowRight /></Link><Link className="button button-secondary" to="/contact/">Get a Quote</Link></div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="browser">
          <div className="browser-top"><i /><i /><i /><span>softsaas.dev</span></div>
          <div className="browser-body"><div className="mini-sidebar"><b /><i /><i /><i /><i /></div><div className="dashboard"><div className="dash-head"><span>Overview</span><b>+24.8%</b></div><div className="chart"><div className="chart-grid" /><svg viewBox="0 0 300 110" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".55"/><stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/></linearGradient></defs><path d="M0 92 C35 80 45 88 72 62 S115 72 145 42 S190 58 215 28 S265 40 300 12 L300 110 L0 110Z" fill="url(#area)"/><path d="M0 92 C35 80 45 88 72 62 S115 72 145 42 S190 58 215 28 S265 40 300 12" fill="none" stroke="#a78bfa" strokeWidth="4"/></svg></div><div className="dash-cards"><span /><span /><span /></div></div></div>
        </div>
        <div className="floating-card card-rating"><span>★</span><div><b>4.9</b><small>Client rating</small></div></div>
        <div className="floating-card card-growth"><small>Growth</small><b>+42%</b><div className="tiny-bars"><i /><i /><i /><i /></div></div>
      </motion.div>
    </section>
  );
}

export function Stats() {
  return <div className="stats-strip">{site.stats.map((stat) => <div key={stat.label}><strong>{stat.value}{stat.suffix}</strong><span>{stat.label}</span></div>)}</div>;
}

export function Services() {
  return <section className="section" id="services"><SectionTitle eyebrow="What we do" title={<>Everything you need to <span className="gradient-text">stand out.</span></>} text="From first sketch to final launch, we bring strategy, design and technology together." /><div className="services-grid">{services.map((service, i) => { const Icon = serviceIcons[service.icon]; return <motion.article className="service-card" key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}><div className="service-icon"><Icon /></div><h3>{service.title}</h3><p>{service.description}</p><FiArrowUpRight className="card-arrow" /></motion.article>; })}</div></section>;
}

export function ProjectVisual({ project, laptopFrame = false, thumbnail = project.thumbnail, imageAlt }) {
  if (laptopFrame && (project.browserUrl || project.desktopApp) && thumbnail && thumbnail !== '/') {
    return (
      <div className={`project-visual ${project.visual}`}>
        <div className="project-laptop" aria-label={`${project.title} displayed in a laptop ${project.desktopApp ? 'app window' : 'browser'}`}>
          <div className="laptop-screen-frame">
            <span className="laptop-camera" />
            <div className="laptop-browser">
              {project.browserUrl && (
                <div className="laptop-toolbar">
                  <span className="laptop-controls"><i /><i /><i /></span>
                  <span className="laptop-address">{project.browserUrl}</span>
                </div>
              )}
              <div className="laptop-display">
                <img src={thumbnail} alt={imageAlt || `${project.title} ${project.desktopApp ? 'desktop app' : 'website'}`} />
              </div>
            </div>
          </div>
          <div className="laptop-base" />
        </div>
      </div>
    );
  }
  return (
    <div className={`project-visual ${project.visual}`}>
      {thumbnail && thumbnail !== '/'
        ? <img src={thumbnail} alt={imageAlt || `${project.title} project banner`} />
        : <div className="mock-browser"><div className="mock-dots"><i /><i /><i /></div><div className="mock-screen"><div className="mock-nav" /><div className="mock-content"><span /><div><i /><i /><i /></div></div></div></div>}
    </div>
  );
}

export function Projects() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', ...new Set(projects.map((project) => project.category))];
  const shown = useMemo(() => filter === 'All' ? projects : projects.filter((project) => project.category === filter), [filter]);
  return (
    <section className="section projects-section" id="projects">
      <SectionTitle eyebrow="Selected work" title={<>Projects we're <span className="gradient-text">proud of.</span></>} />
      <div className="filter-row">{filters.map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <motion.div className="projects-grid" layout>
        <AnimatePresence mode="popLayout">
          {shown.map((project) => {
            const appLink = project.liveLinks?.find((link) => link.type === 'app');
            return (
              <motion.article layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} className="project-card" key={project.id}>
                <Link to={`/project/${project.id}/`} className="project-image"><ProjectVisual project={project} laptopFrame /><div className="project-overlay"><span>View case study <FiArrowRight /></span></div></Link>
                <div className="project-meta">
                  <div><span>{project.category}{project.year ? ` · ${project.year}` : ''}{project.status ? ` · ${project.status}` : ''}</span><h3><Link to={`/project/${project.id}/`} aria-label={`View ${project.title} project details`}>{project.title}</Link></h3></div>
                  <div className="project-actions">
                    {appLink && <a href={appLink.url} target="_blank" rel="noreferrer" aria-label={appLink.label || `Open ${project.title}`} title={appLink.type === 'app' ? appLink.label : 'App'}><FiSmartphone /></a>}
                    {project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}><FiExternalLink /></a>}
                  </div>
                </div>
                <div className="tech-row">{project.techStack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

export function Process() {
  const steps = [['01','Discuss','We learn about your goals, users and challenges.'],['02','Design','We shape the strategy, interface and visual direction.'],['03','Build','We develop in clear stages with regular updates.'],['04','Deliver','We test, launch and help your team take it forward.']];
  return <section className="section process-section"><SectionTitle eyebrow="How it works" title={<>A simple process. <span className="gradient-text">Great outcomes.</span></>} /><div className="process-grid">{steps.map((step, i) => <motion.article key={step[0]} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><span className="step-number">{step[0]}</span><div className="step-dot" /><h3>{step[1]}</h3><p>{step[2]}</p></motion.article>)}</div></section>;
}

export function Pricing() {
  return <PricingSection />;
}

export function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (event) => { event.preventDefault(); setSent(true); event.currentTarget.reset(); };
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-copy">
        <div className="eyebrow"><span /> Start a project</div>
        <h2>Have an idea? <span className="gradient-text">Let's make it real.</span></h2>
        <p>Tell us a little about your project. We'll get back to you within one business day.</p>
        <div className="team-contact-list">
          {site.team.map((member) => (
            <article className="team-contact-card" key={member.email}>
              <div className="team-contact-heading">
                {member.image
                  ? <img className="team-avatar team-photo" src={member.image} alt={`${member.name}`} />
                  : <span className="team-avatar">{member.name.split(' ').map((part) => part[0]).slice(0, 2).join('')}</span>}
                <div><h3>{member.name}</h3><small>{member.role}</small></div>
              </div>
              <a href={`tel:${member.phone.replace(/\s/g, '')}`}><FiPhone />{member.phone}</a>
              <a href={`mailto:${member.email}`}><FiMail />{member.email}</a>
            </article>
          ))}
        </div>
        <a className="contact-address" href={site.address.mapUrl} target="_blank" rel="noreferrer"><span><FiMapPin /></span><div><small>Based in · Open map</small><b>{site.address.locality}, {site.address.city}, {site.address.postalCode}, {site.address.country}</b></div></a>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <div className="form-row"><label>Name<input name="name" required placeholder="Your name" /></label><label>Email<input name="email" type="email" required placeholder="you@company.com" /></label></div>
        <div className="form-row"><label>Project type<select name="type" defaultValue=""><option value="" disabled>Select a type</option><option>Website</option><option>Web App</option><option>Mobile App</option><option>Branding</option></select></label><label>Budget<select name="budget" defaultValue=""><option value="" disabled>Select range</option><option>Under ₹10,000</option><option>₹10,000 - ₹25,000</option><option>₹25,000 - ₹50,000</option><option>₹50,000+</option></select></label></div>
        <label>Message<textarea name="message" required minLength="20" placeholder="Tell us about your project, goals and timeline..." /></label>
        <button className="button" type="submit">Send Message <FiArrowRight /></button>
        {sent && <div className="success-toast">Thanks! Your message is ready for our team.</div>}
      </form>
    </section>
  );
}
