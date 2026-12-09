import { useEffect } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import { FiCheck, FiChevronLeft, FiChevronRight, FiExternalLink, FiGithub, FiCalendar, FiClock } from 'react-icons/fi';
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
  const liveLinks = project.liveLinks?.length ? project.liveLinks : (project.links?.live ? [{ label: 'Visit live project', url: project.links.live, type: 'website' }] : []);
  const periodLabel = project.period?.start
    ? `${project.period.start}${project.period.lastUpdate ? ` — Updated ${project.period.lastUpdate}` : ''}`
    : null;
  const screenshots = project.screenshots || [];
  const webScreenshots = screenshots.filter((screenshot) => typeof screenshot === 'string' || !/android|mobile|desktop|windows/i.test(screenshot.device || ''));
  const desktopScreenshots = screenshots.filter((screenshot) => typeof screenshot !== 'string' && /desktop|windows/i.test(screenshot.device || ''));
  const mobileScreenshots = screenshots.filter((screenshot) => typeof screenshot !== 'string' && /android|mobile/i.test(screenshot.device || ''));
  return (
    <>
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main className="detail-page">
        <section className="detail-hero">
          <div className="eyebrow"><span /> {project.category}{project.status ? ` · ${project.status}` : ''}{project.year ? ` · ${project.year}` : ''}</div>
          <h1>{project.title}</h1>
          <p>{project.summary}</p>
          <div className="detail-actions">
            {liveLinks.map((link) => <a className="button" href={link.url} target="_blank" rel="noreferrer" key={link.url}>{link.label} <FiExternalLink /></a>)}
            {project.links?.github && <a className="button button-secondary" href={project.links.github} target="_blank" rel="noreferrer"><FiGithub /> Source code</a>}
            <Link className="button button-secondary" to="/projects/">All projects</Link>
          </div>
        </section>
        <section className="detail-showcase"><ProjectVisual project={project} laptopFrame /></section>
        <section className="detail-gallery">
          <div className="detail-gallery-heading"><span>Screenshots</span><h2>Inside the project.</h2></div>
          {screenshots.length > 0 ? (
            <>
              {webScreenshots.length > 0 && (
                <div className="detail-gallery-group">
                  <h3>Web application</h3>
                  <div className="detail-gallery-grid detail-gallery-grid-web">
                    {webScreenshots.map((screenshot, screenshotIndex) => {
                      const src = typeof screenshot === 'string' ? screenshot : screenshot.src;
                      const alt = typeof screenshot === 'string' ? `${project.title} web screenshot ${screenshotIndex + 1}` : screenshot.alt;
                      return (
                        <figure key={src}>
                          <div className="detail-laptop-visual">
                            <ProjectVisual
                              project={project}
                              laptopFrame
                              thumbnail={src}
                              imageAlt={alt || `${project.title} web screenshot ${screenshotIndex + 1}`}
                            />
                          </div>
                          {typeof screenshot !== 'string' && screenshot.device && <figcaption>{screenshot.device}</figcaption>}
                        </figure>
                      );
                    })}
                  </div>
                </div>
              )}
              {desktopScreenshots.length > 0 && (
                <div className="detail-gallery-group">
                  <h3>Desktop application</h3>
                  <div className="detail-gallery-grid detail-gallery-grid-web">
                    {desktopScreenshots.map((screenshot, screenshotIndex) => {
                      const src = screenshot.src;
                      const alt = screenshot.alt || `${project.title} desktop screenshot ${screenshotIndex + 1}`;
                      return (
                        <figure key={src}>
                          <div className="detail-laptop-visual">
                            <ProjectVisual
                              project={{ ...project, browserUrl: null, desktopApp: true }}
                              laptopFrame
                              thumbnail={src}
                              imageAlt={alt}
                            />
                          </div>
                          {screenshot.device && <figcaption>{screenshot.device}</figcaption>}
                        </figure>
                      );
                    })}
                  </div>
                </div>
              )}
              {mobileScreenshots.length > 0 && (
                <div className="detail-gallery-group">
                  <h3>Mobile application</h3>
                  <div className="detail-gallery-grid detail-gallery-grid-mobile">
                    {mobileScreenshots.map((screenshot, screenshotIndex) => {
                      const src = screenshot.src;
                      const alt = screenshot.alt || `${project.title} mobile screenshot ${screenshotIndex + 1}`;
                      return (
                        <figure key={src}>
                          <div className="mobile-device-frame">
                            <span className="mobile-device-earpiece" aria-hidden="true" />
                            <span className="mobile-device-camera" aria-hidden="true" />
                            <div className="mobile-device-screen">
                              <img src={src} alt={alt} loading="lazy" />
                            </div>
                          </div>
                        </figure>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          ) : (
            <p className="gallery-empty">Project screenshots haven’t been added yet. Add image paths to this project’s <code>screenshots</code> array in <code>src/data/projects.json</code>; store the files under <code>public/data/projects/{project.id}/screenshots/</code>.</p>
          )}
        </section>
        <section className="detail-overview">
          <div><span>Overview</span><h2>{project.description}</h2></div>
          <dl>
            {project.client && <div><dt>Client</dt><dd>{project.client}</dd></div>}
            {project.type && <div><dt>Project type</dt><dd>{project.type.replace('-', ' ')}</dd></div>}
            {project.duration && <div><dt><FiClock /> Duration</dt><dd>{project.duration}</dd></div>}
            {project.role && <div><dt>Role</dt><dd>{project.role}</dd></div>}
            {periodLabel && <div><dt><FiCalendar /> Timeline</dt><dd>{periodLabel}</dd></div>}
          </dl>
        </section>
        {(project.problem || project.solution) && (
          <section className="detail-story">
            {project.problem && <article><span>The challenge</span><h3>{project.problem}</h3></article>}
            {project.solution && <article><span>The solution</span><h3>{project.solution}</h3></article>}
          </section>
        )}
        {project.targetUsers?.length > 0 && (
          <section className="detail-data-section">
            <span>Built for</span>
            <div className="detail-chip-grid">{project.targetUsers.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
        )}
        {project.modules?.length > 0 && (
          <section className="detail-data-section">
            <span>Core modules</span>
            <div className="detail-chip-grid">{project.modules.map((item) => <span key={item}>{item}</span>)}</div>
          </section>
        )}
        {project.features?.length > 0 && (
          <section className="detail-features">
            <div><span>Capabilities</span><h2>Everything included.</h2></div>
            <ul>{project.features.map((feature) => <li key={feature}><FiCheck /> <span>{feature}</span></li>)}</ul>
          </section>
        )}
        {project.highlights?.length > 0 && (
          <section className="detail-data-section">
            <span>Technical highlights</span>
            <ul className="detail-bullet-list">{project.highlights.map((item) => <li key={item}><FiCheck /> {item}</li>)}</ul>
          </section>
        )}
        {project.architecture && (
          <section className="detail-data-section"><span>Architecture</span><h3>{project.architecture}</h3></section>
        )}
        {project.api && (
          <section className="detail-technical-grid">
            <article><span>API</span><h3>{project.api.style}</h3>{project.api.groups?.map((item) => <p key={item}>{item}</p>)}</article>
            {project.api.realtimeEvents?.length > 0 && <article><span>Realtime events</span>{project.api.realtimeEvents.map((item) => <p key={item}>{item}</p>)}</article>}
          </section>
        )}
        {project.database && (
          <section className="detail-technical-grid">
            <article><span>Database</span><h3>{project.database.engine}</h3><p>{project.database.tables} tables</p></article>
            {project.database.notable?.length > 0 && <article><span>Key tables</span>{project.database.notable.map((item) => <p key={item}>{item}</p>)}</article>}
          </section>
        )}
        {project.security?.length > 0 && (
          <section className="detail-data-section"><span>Security</span><ul className="detail-bullet-list">{project.security.map((item) => <li key={item}><FiCheck /> {item}</li>)}</ul></section>
        )}
        {project.results?.length > 0 && (
          <section className="detail-results"><div><span>Results</span><h2>Built for measurable impact.</h2></div><div>{project.results.map((result) => <p key={result}><FiCheck /> {result}</p>)}</div></section>
        )}
        <div className="detail-tech">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
        {project.repos?.length > 0 && (
          <section className="detail-repos">
            <span>Repositories</span>
            {project.repos.map((repo) => <a href={repo.url} target="_blank" rel="noreferrer" key={repo.url}><FiGithub /><div><b>{repo.name}</b><small>{repo.purpose}</small></div>{repo.commits ? <em>{repo.commits} commits</em> : null}<FiExternalLink /></a>)}
          </section>
        )}
        <nav className="project-nav"><Link to={`/project/${previous.id}`}><FiChevronLeft /><div><small>Previous</small><b>{previous.title}</b></div></Link><Link to={`/project/${next.id}`}><div><small>Next</small><b>{next.title}</b></div><FiChevronRight /></Link></nav>
      </main>
      <Footer />
    </>
  );
}
