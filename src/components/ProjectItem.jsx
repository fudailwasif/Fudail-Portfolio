import { Link } from 'react-router-dom';
import Arrow from './Arrow';
import { projectsData } from '../data/projects';

export default function ProjectItem({ project }) {
  const url = `/projects/${project.slug}`;
  return <article id={project.id} tabIndex={-1} className="case-row" aria-labelledby={`${project.id}-title`}>
    <span className="case-divider" aria-hidden="true" />
    <div className="case-top case-meta mono"><span>{project.number} — {String(projectsData.length).padStart(2, '0')}</span><span>{project.category} / {project.status}</span></div>
    <h3 id={`${project.id}-title`} className="case-title"><Link to={url}><span className="case-title-mask"><span className="case-title-line">{project.title}</span></span></Link>{project.subtitle && <span className="case-subtitle case-meta">{project.subtitle}</span>}</h3>
    <div className="case-bottom case-meta">
      <div className="case-summary"><p className="case-description">{project.description}</p><p className="case-focus"><span className="mono">Engineering focus</span>{project.engineering}</p></div>
      <ul className="case-tags mono" aria-label={`${project.title} technologies`}>{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <Link className="text-link case-study-action" to={url}>View case study<Arrow /></Link>
    </div>
  </article>;
}
