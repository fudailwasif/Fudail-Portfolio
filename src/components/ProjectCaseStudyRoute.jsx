import { lazy, Suspense } from 'react';

const ProjectCaseStudy = lazy(() => import('./ProjectCaseStudy.jsx'));

export default function ProjectCaseStudyRoute() {
  return <Suspense fallback={<main className="case-study-loading" aria-busy="true">Loading case study…</main>}>
    <ProjectCaseStudy />
  </Suspense>;
}
