import { useEffect, useMemo, useState } from 'react';
import { HashRouter, Link, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiArrowRight, FiArrowUpRight, FiMenu, FiX, FiSun, FiMoon, FiCheck,
  FiCode, FiPenTool, FiSmartphone, FiShoppingBag, FiLayers, FiLifeBuoy,
  FiGithub, FiLinkedin, FiInstagram, FiMail, FiMessageCircle,
  FiChevronLeft, FiChevronRight, FiExternalLink
} from 'react-icons/fi';
import site from './data/site.json';
import projects from './data/projects.json';
import pricing from './data/pricing.json';
import services from './data/services.json';
import testimonials from './data/testimonials.json';
import './App.css';

const serviceIcons = { code: FiCode, design: FiPenTool, mobile: FiSmartphone, cart: FiShoppingBag, brand: FiLayers, support: FiLifeBuoy };

function ScrollEffects() {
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

function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const { hidden, progress } = ScrollEffects();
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

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-glow glow-one" /><div className="hero-glow glow-two" />
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
        <div className="eyebrow"><span /> Independent digital team</div>
        <h1>We build <span className="gradient-text">digital experiences</span> that move brands forward.</h1>
        <p>{site.heroText}</p>
        <div className="hero-buttons">
          <a className="button" href="#projects">View Projects <FiArrowRight /></a>
          <a className="button button-secondary" href="#contact">Get a Quote</a>
        </div>
      </motion.div>
      <motion.div className="hero-visual" initial={{ opacity: 0, scale: 0.9, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8, delay: 0.15 }}>
        <div className="orb orb-one" /><div className="orb orb-two" />
        <div className="browser">
          <div className="browser-top"><i /><i /><i /><span>softsaas.dev</span></div>
          <div className="browser-body">
            <div className="mini-sidebar"><b /><i /><i /><i /><i /></div>
            <div className="dashboard">
              <div className="dash-head"><span>Overview</span><b>+24.8%</b></div>
              <div className="chart"><div className="chart-grid" /><svg viewBox="0 0 300 110" preserveAspectRatio="none"><defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".55"/><stop offset="1" stopColor="#8b5cf6" stopOpacity="0"/></linearGradient></defs><path d="M0 92 C35 80 45 88 72 62 S115 72 145 42 S190 58 215 28 S265 40 300 12 L300 110 L0 110Z" fill="url(#area)"/><path d="M0 92 C35 80 45 88 72 62 S115 72 145 42 S190 58 215 28 S265 40 300 12" fill="none" stroke="#a78bfa" strokeWidth="4"/></svg></div>
              <div className="dash-cards"><span /><span /><span /></div>
            </div>
          </div>
        </div>
        <div className="floating-card card-rating"><span>★</span><div><b>4.9</b><small>Client rating</small></div></div>
        <div className="floating-card card-growth"><small>Growth</small><b>+42%</b><div className="tiny-bars"><i /><i /><i /><i /></div></div>
      </motion.div>
    </section>
  );
}

function Stats() {
  return <div className="stats-strip">{site.stats.map((stat) => <div key={stat.label}><strong>{stat.value}{stat.suffix}</strong><span>{stat.label}</span></div>)}</div>;
}

function SectionTitle({ eyebrow, title, text }) {
  return <div className="section-title"><div className="eyebrow"><span /> {eyebrow}</div><h2>{title}</h2>{text && <p>{text}</p>}</div>;
}

function Services() {
  return (
    <section className="section" id="services">
      <SectionTitle eyebrow="What we do" title={<>Everything you need to <span className="gradient-text">stand out.</span></>} text="From first sketch to final launch, we bring strategy, design and technology together." />
      <div className="services-grid">
        {services.map((service, i) => { const Icon = serviceIcons[service.icon]; return (
          <motion.article className="service-card" key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
            <div className="service-icon"><Icon /></div><h3>{service.title}</h3><p>{service.description}</p><FiArrowUpRight className="card-arrow" />
          </motion.article>
        ); })}
      </div>
    </section>
  );
}

function ProjectVisual({ project }) {
  return <div className={`project-visual ${project.visual}`}><div className="mock-browser"><div className="mock-dots"><i /><i /><i /></div><div className="mock-screen"><div className="mock-nav" /><div className="mock-content"><span /><div><i /><i /><i /></div></div></div></div></div>;
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const filters = ['All', 'Web', 'Mobile', 'E-commerce', 'Brand'];
  const shown = useMemo(() => filter === 'All' ? projects : projects.filter((p) => p.category.includes(filter) || (filter === 'Web' && p.category === 'Web App')), [filter]);
  return (
    <section className="section projects-section" id="projects">
      <SectionTitle eyebrow="Selected work" title={<>Projects we're <span className="gradient-text">proud of.</span></>} />
      <div className="filter-row">{filters.map((item) => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div>
      <motion.div className="projects-grid" layout>
        <AnimatePresence mode="popLayout">
          {shown.map((project) => (
            <motion.article layout initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .96 }} className="project-card" key={project.id}>
              <Link to={`/project/${project.id}`} className="project-image"><ProjectVisual project={project} /><div className="project-overlay"><span>View case study <FiArrowRight /></span></div></Link>
              <div className="project-meta"><div><span>{project.category} · {project.year}</span><h3>{project.title}</h3></div>{project.links.live && <a href={project.links.live} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}><FiExternalLink /></a>}</div>
              <div className="tech-row">{project.techStack.slice(0, 3).map((tech) => <span key={tech}>{tech}</span>)}</div>
            </motion.article>
          ))}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

function Process() {
  const steps = [
    ['01', 'Discuss', 'We learn about your goals, users and challenges.'],
    ['02', 'Design', 'We shape the strategy, interface and visual direction.'],
    ['03', 'Build', 'We develop in clear stages with regular updates.'],
    ['04', 'Deliver', 'We test, launch and help your team take it forward.']
  ];
  return (
    <section className="section process-section">
      <SectionTitle eyebrow="How it works" title={<>A simple process. <span className="gradient-text">Great outcomes.</span></>} />
      <div className="process-grid">{steps.map((step, i) => <motion.article key={step[0]} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><span className="step-number">{step[0]}</span><div className="step-dot" /><h3>{step[1]}</h3><p>{step[2]}</p></motion.article>)}</div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="section" id="pricing">
      <SectionTitle eyebrow="Simple pricing" title={<>Choose a plan that <span className="gradient-text">fits.</span></>} text="Clear starting points, with custom quotes whenever your idea needs something unique." />
      <div className="pricing-grid">
        {pricing.map((tier) => <article className={`pricing-card ${tier.popular ? 'popular' : ''}`} key={tier.id}>
          {tier.popular && <div className="popular-label">Most popular</div>}
          <h3>{tier.name}</h3><p className="tier-tagline">{tier.tagline}</p>
          <div className="tier-price">{tier.currency && <small>{tier.currency}</small>}<strong>{tier.price}</strong></div><span className="billing">{tier.billing}</span>
          <div className="tier-divider" />
          <ul>{tier.features.map((feature) => <li key={feature}><FiCheck /> {feature}</li>)}</ul>
          <a className={`button ${tier.popular ? '' : 'button-secondary'}`} href="#contact">{tier.cta} <FiArrowRight /></a>
        </article>)}
      </div>
      <p className="quote-note">Need something else? <a href="#contact">Request a custom quote</a></p>
    </section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  const submit = (event) => { event.preventEvent?.(); event.preventDefault(); setSent(true); event.currentTarget.reset(); };
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-copy">
        <div className="eyebrow"><span /> Start a project</div>
        <h2>Have an idea? <span className="gradient-text">Let's make it real.</span></h2>
        <p>Tell us a little about your project. We'll get back to you within one business day.</p>
        <div className="contact-links"><a href={`mailto:${site.email}`}><span><FiMail /></span><div><small>Email us</small><b>{site.email}</b></div></a><a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noreferrer"><span><FiMessageCircle /></span><div><small>WhatsApp</small><b>Chat with us</b></div></a></div>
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

function Footer() {
  return (
    <footer><div className="footer-main"><Link className="brand" to="/"><span className="brand-mark">S</span><span>SoftSaas</span></Link><p>Independent digital team crafting useful, beautiful products.</p><div className="socials"><a href={site.social.github} aria-label="GitHub"><FiGithub /></a><a href={site.social.linkedin} aria-label="LinkedIn"><FiLinkedin /></a><a href={site.social.instagram} aria-label="Instagram"><FiInstagram /></a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} SoftSaas. All rights reserved.</span><a href="#home">Back to top <FiArrowRight /></a></div></footer>
  );
}

function Home({ theme, toggleTheme }) {
  return <><Navbar theme={theme} toggleTheme={toggleTheme} /><main><Hero /><Stats /><Services /><Projects /><Process /><Pricing />{testimonials.length > 0 && <section />}<Contact /></main><Footer /><a className="sticky-mobile-cta" href="#contact">Get a Quote <FiArrowRight /></a></>;
}

function ProjectDetail({ theme, toggleTheme }) {
  const { id } = useParams();
  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];
  const location = useLocation();
  useEffect(() => window.scrollTo(0, 0), [location.pathname]);
  if (!project) return <div className="not-found"><h1>Project not found</h1><Link className="button" to="/">Back home</Link></div>;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return <><Navbar theme={theme} toggleTheme={toggleTheme} /><main className="detail-page"><section className="detail-hero"><div className="eyebrow"><span /> {project.category} · {project.year}</div><h1>{project.title}</h1><p>{project.summary}</p><div className="detail-actions">{project.links.live && <a className="button" href={project.links.live} target="_blank" rel="noreferrer">View live <FiExternalLink /></a>}<Link className="button button-secondary" to="/">All projects</Link></div></section><section className="detail-showcase"><ProjectVisual project={project} /></section><section className="detail-overview"><div><span>Overview</span><h2>{project.description}</h2></div><dl><div><dt>Client</dt><dd>{project.client}</dd></div><div><dt>Duration</dt><dd>{project.duration}</dd></div><div><dt>Role</dt><dd>{project.role}</dd></div></dl></section><section className="detail-story"><article><span>The challenge</span><h3>{project.problem}</h3></article><article><span>The solution</span><h3>{project.solution}</h3></article></section><section className="detail-results"><div><span>Results</span><h2>Built for measurable impact.</h2></div><div>{project.results.map((result) => <p><FiCheck /> {result}</p>)}</div></section><div className="detail-tech">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div><nav className="project-nav"><Link to={`/project/${previous.id}`}><FiChevronLeft /><div><small>Previous</small><b>{previous.title}</b></div></Link><Link to={`/project/${next.id}`}><div><small>Next</small><b>{next.title}</b></div><FiChevronRight /></Link></nav></main><Footer /></>;
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
  useEffect(() => { document.documentElement.dataset.theme = theme; localStorage.setItem('theme', theme); }, [theme]);
  const toggleTheme = () => setTheme((value) => value === 'dark' ? 'light' : 'dark');
  return <HashRouter><Routes><Route path="/" element={<Home theme={theme} toggleTheme={toggleTheme} />} /><Route path="/project/:id" element={<ProjectDetail theme={theme} toggleTheme={toggleTheme} />} /></Routes></HashRouter>;
}
export default App;
