import { projectsData } from '../data/projects';
import ProjectItem from './ProjectItem';

export default function Projects() {
  return <section id="work" tabIndex={-1} className="work-section section-shell light-section" aria-labelledby="work-title">
    <div className="section-heading"><p className="eyebrow mono">01 / Selected work</p><div><h2 id="work-title" data-split>A few things<br />I’ve put into the world.</h2><p className="section-intro">Different problems. Different systems. The same attention to detail.</p></div></div>
    <div className="projects-list">{projectsData.map(project => <ProjectItem key={project.id} project={project} />)}</div>
  </section>;
}
