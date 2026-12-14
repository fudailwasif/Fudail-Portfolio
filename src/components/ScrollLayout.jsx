import { useLayoutEffect } from 'react';
import { useLocation, Routes, Route } from 'react-router-dom';
import App from '../App.jsx';
import NotFound from './NotFound.jsx';
import ProjectCaseStudyRoute from './ProjectCaseStudyRoute.jsx';
import useScroll from '../hooks/useScroll.js';

export default function ScrollLayout() {
  const location = useLocation();
  const scroll = useScroll();

  useLayoutEffect(() => {
    if (location.hash && document.getElementById(location.hash.slice(1))) {
      scroll.navigate(location.hash, { history: false, immediate: true });
    } else {
      scroll.to(0, { immediate: true });
    }
    const frame = requestAnimationFrame(scroll.refresh);
    return () => cancelAnimationFrame(frame);
  }, [location.pathname, location.key, location.hash, scroll]);

  return <Routes>
    <Route path="/" element={<App scroll={scroll} />} />
    <Route path="/projects/:slug" element={<ProjectCaseStudyRoute />} />
    <Route path="*" element={<NotFound />} />
  </Routes>;
}
