import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import projects from '../data/projects.json';

const SITE_URL = 'https://softsaas.vercel.app';
const DEFAULT_IMAGE = `${SITE_URL}/logo512.png`;

const PAGE_META = {
  '/': {
    title: 'SoftSaas — Web & Mobile App Development',
    description: 'SoftSaas is an independent digital team in Coochbehar, India, building responsive websites, mobile apps, SaaS products and custom software.'
  },
  '/services': {
    title: 'Web & Mobile App Development Services | SoftSaas',
    description: 'Explore web development, mobile app, UI/UX design, e-commerce, brand identity and ongoing software support services from SoftSaas.'
  },
  '/projects': {
    title: 'Web & Mobile App Portfolio | SoftSaas',
    description: 'Browse custom web applications, mobile apps and business software built by the SoftSaas development team.'
  },
  '/pricing': {
    title: 'Custom Software Pricing | SoftSaas',
    description: 'Review indicative pricing for custom websites, web applications, mobile apps and business software from SoftSaas.'
  },
  '/contact': {
    title: 'Contact SoftSaas | Web & App Development',
    description: 'Discuss your website, mobile app or custom software idea with the SoftSaas team in Coochbehar, India.'
  }
};

function normalizePath(pathname) {
  if (pathname === '/') return pathname;
  return pathname.replace(/\/+$/, '');
}

function absoluteUrl(path) {
  if (!path) return DEFAULT_IMAGE;
  if (/^https?:\/\//i.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

function setMeta(selector, attribute, content) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, content);
}

function getPageMeta(pathname) {
  const normalizedPath = normalizePath(pathname);
  const projectMatch = normalizedPath.match(/^\/project\/([^/]+)$/);
  if (projectMatch) {
    const project = projects.find((item) => item.id === projectMatch[1]);
    if (project) {
      return {
        title: `${project.title} — ${project.category} Case Study | SoftSaas`,
        description: project.summary,
        image: absoluteUrl(project.thumbnail),
        project
      };
    }
  }

  return PAGE_META[normalizedPath] || {
    title: 'Page Not Found | SoftSaas',
    description: 'The requested page could not be found.',
    robots: 'noindex, follow'
  };
}

export default function Seo() {
  const location = useLocation();

  useEffect(() => {
    const normalizedPath = normalizePath(location.pathname);
    const meta = getPageMeta(location.pathname);
    const url = normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
    const image = meta.image || DEFAULT_IMAGE;
    const robots = meta.robots || 'index, follow';

    document.title = meta.title;
    setMeta('meta[name="description"]', 'content', meta.description);
    setMeta('meta[name="robots"]', 'content', robots);
    setMeta('link[rel="canonical"]', 'href', url);
    setMeta('meta[property="og:title"]', 'content', meta.title);
    setMeta('meta[property="og:description"]', 'content', meta.description);
    setMeta('meta[property="og:url"]', 'content', url);
    setMeta('meta[property="og:image"]', 'content', image);
    setMeta('meta[property="og:image:alt"]', 'content', meta.title);
    setMeta('meta[name="twitter:title"]', 'content', meta.title);
    setMeta('meta[name="twitter:description"]', 'content', meta.description);
    setMeta('meta[name="twitter:image"]', 'content', image);
    setMeta('meta[name="twitter:image:alt"]', 'content', meta.title);

    const schema = document.getElementById('route-schema');
    if (schema) {
      const routeSchema = meta.project
        ? {
            '@context': 'https://schema.org',
            '@type': 'CreativeWork',
            name: meta.project.title,
            description: meta.project.summary,
            url,
            image,
            author: {
              '@type': 'Organization',
              name: 'SoftSaas',
              url: `${SITE_URL}/`
            }
          }
        : {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: meta.title,
            description: meta.description,
            url,
            isPartOf: {
              '@type': 'WebSite',
              name: 'SoftSaas',
              url: `${SITE_URL}/`
            }
          };
      schema.textContent = JSON.stringify(routeSchema);
    }
  }, [location.pathname]);

  return null;
}
