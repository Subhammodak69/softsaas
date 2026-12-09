import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { FiCheck, FiChevronLeft, FiChevronRight, FiExternalLink } from 'react-icons/fi';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import { ProjectVisual } from '../components/sections/HomeSections';
import projects from '../data/projects.json';

export default function ProjectDetail({ theme, toggleTheme }) {
  const { id } = useParams();
  const location = useLocation();
  const index = projects.findIndex((project) => project.id === id);
  const project = projects[index];
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);
  if (!project) return <div className="not-found"><h1>Project not found</h1><Link className="button" to="/">Back home</Link></div>;
  const previous = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="detail-page">
        <section className="detail-hero"><div className="eyebrow"><span /> {project.category} · {project.year}</div><h1>{project.title}</h1><p>{project.summary}</p><div className="detail-actions">{project.links.live && <a className="button" href={project.links.live} target="_blank" rel="noreferrer">View live <FiExternalLink /></a>}<Link className="button button-secondary" to="/">All projects</Link></div></section>
        <section className="detail-showcase"><ProjectVisual project={project} /></section>
        <section className="detail-overview"><div><span>Overview</span><h2>{project.description}</h2></div><dl><div><dt>Client</dt><dd>{project.client}</dd></div><div><dt>Duration</dt><dd>{project.duration}</dd></div><div><dt>Role</dt><dd>{project.role}</dd></div></dl></section>
        <section className="detail-story"><article><span>The challenge</span><h3>{project.problem}</h3></article><article><span>The solution</span><h3>{project.solution}</h3></article></section>
        <section className="detail-results"><div><span>Results</span><h2>Built for measurable impact.</h2></div><div>{project.results.map((result) => <p key={result}><FiCheck /> {result}</p>)}</div></section>
        <div className="detail-tech">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        <nav className="project-nav"><Link to={`/project/${previous.id}`}><FiChevronLeft /><div><small>Previous</small><b>{previous.title}</b></div></Link><Link to={`/project/${next.id}`}><div><small>Next</small><b>{next.title}</b></div><FiChevronRight /></Link></nav>
      </main>
      <Footer />
    </>
  );
}
