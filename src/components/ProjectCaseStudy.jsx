import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import Arrow from './Arrow';
import CustomCursor from './CustomCursor';
import NotFound from './NotFound';
import ProjectMediaGallery from './ProjectMediaGallery';
import usePageMotion from '../hooks/usePageMotion';
import { projectsBySlug, projectsData } from '../data/projects';

const site = 'https://fudailwasif.vercel.app';

function ArchitectureDiagram({ project }) {
  const layers = project.caseStudy.architecture;
  return <figure className="architecture-figure" aria-label={`${project.title} system flow`}>
    <ol className="architecture-layers" style={{ "--layer-count": layers.length }}>
      {layers.map((layer, index) => <li className="architecture-layer" key={layer.label}>
        <div className="architecture-layer-heading"><span className="mono">{String(index + 1).padStart(2, '0')}</span><h3>{layer.label}</h3></div>
        <ul className="architecture-nodes">{layer.nodes.map(node => <li key={node}>{node}</li>)}</ul>
      </li>)}
    </ol>
    <figcaption className="sr-only">High-level flow from {layers.map(layer => `${layer.label}: ${layer.nodes.join(', ')}`).join(' to ')}. Only public-facing components and services are shown.</figcaption>
  </figure>;
}

function Metadata({ project }) {
  useEffect(() => {
    const priorTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const canonical = document.querySelector('link[rel="canonical"]');
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const ogDescription = document.querySelector('meta[property="og:description"]');
    const values = {
      description: description?.content,
      canonical: canonical?.href,
      ogTitle: ogTitle?.content,
      ogDescription: ogDescription?.content,
    };
    const title = `${project.title} — Case Study | Fudail Wasif`;
    const summary = project.description;
    document.title = title;
    if (description) description.content = summary;
    if (canonical) canonical.href = `${site}/projects/${project.slug}`;
    if (ogTitle) ogTitle.content = title;
    if (ogDescription) ogDescription.content = summary;
    document.getElementById('case-study-title')?.focus({ preventScroll: true });
    return () => {
      document.title = priorTitle;
      if (description) description.content = values.description;
      if (canonical && values.canonical) canonical.href = values.canonical;
      if (ogTitle) ogTitle.content = values.ogTitle;
      if (ogDescription) ogDescription.content = values.ogDescription;
    };
  }, [project]);
  return null;
}

function CaseSection({ number, title, children }) {
  if (!children) return null;
  return <section className="case-study-section" data-reveal aria-labelledby={`case-section-${number}`}>
    <p className="mono case-study-number">{number} /</p><div><h2 id={`case-section-${number}`}>{title}</h2>{children}</div>
  </section>;
}

export default function ProjectCaseStudy() {
  const { slug } = useParams();
  const root = useRef(null);
  usePageMotion(root, true, slug);
  const project = projectsBySlug[slug];
  if (!project) return <NotFound />;

  const study = project.caseStudy;
  const next = projectsData[(projectsData.findIndex(item => item.id === project.id) + 1) % projectsData.length];
  return <div ref={root} className="case-study-page">
    <Metadata project={project} />
    <CustomCursor ready />
    <a className="skip-link" href="#case-study-main">Skip to content</a>
    <header className="case-study-header section-shell">
      <Link className="wordmark" to="/" aria-label="Fudail Wasif portfolio home">F/W.</Link>
      <Link className="case-study-back mono" to="/#work"><Arrow down /> Selected work</Link>
      <span className="mono">Case study / {project.number}</span>
    </header>
    <main id="case-study-main" tabIndex={-1}>
      <section className="case-study-hero section-shell" aria-labelledby="case-study-title">
        <p className="mono">{project.category} <span aria-hidden="true">/</span> {project.status}</p>
        <h1 id="case-study-title" tabIndex={-1}>{project.title}</h1>
        <p className="case-study-deck">{study.overview}</p>
        <div className="case-study-meta"><span><small className="mono">Role</small>{project.role}</span><span><small className="mono">Status</small>{project.status}</span><span><small className="mono">Stack</small>{project.tags.join(' · ')}</span></div>
      </section>
      <ProjectMediaGallery key={project.id} project={project} />
      <div className="case-study-content section-shell">
        <CaseSection number="01" title="Overview"><p>{study.problem}</p></CaseSection>
        <CaseSection number="02" title="What it does"><p>{project.description}</p><ul className="case-study-list">{study.highlights.map(item => <li key={item}>{item}</li>)}</ul></CaseSection>
        <CaseSection number="03" title="System architecture"><ArchitectureDiagram project={project} /></CaseSection>
        <CaseSection number="04" title="Implementation decisions"><p>{study.implementation}</p></CaseSection>
        <CaseSection number="05" title="Security and privacy"><p>{study.security}</p></CaseSection>
        <CaseSection number="06" title="Testing and results">{study.testing && <p>{study.testing}</p>}</CaseSection>
        <CaseSection number="07" title="Current limitations"><p>{study.limitations}</p></CaseSection>
        <CaseSection number="08" title="Future improvements"><p>{study.future}</p></CaseSection>
      </div>
      <nav className="case-study-project-nav section-shell" aria-label="Other project case studies">
        <Link to="/#work" className="text-link">All selected work <Arrow /></Link>
        <Link to={`/projects/${next.slug}`} className="text-link">Next: {next.title} <Arrow /></Link>
      </nav>
      <section className="case-study-contact section-shell"><p className="mono">Have something worth building?</p><a className="text-link" href="mailto:fudailwasif.dev@gmail.com">Get in touch <Arrow /></a></section>
    </main>
    <footer className="site-footer section-shell mono"><span>© 2026 Fudail Wasif</span><Link to="/">Portfolio home</Link><a href="#case-study-title">Back to top ↑</a></footer>
  </div>;
}
