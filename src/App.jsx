import { useCallback, useEffect, useRef, useState } from 'react';
import NavBar from './components/NavBar';
import Hero from './components/Hero';
import Projects from './components/Projects';
import About from './components/About';
import Skills from './components/Skills';
import Philosophy from './components/Philosophy';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import usePageMotion from './hooks/usePageMotion';
import { ScrollTrigger, hasLimitedResources } from './lib/motion';
import CustomCursor from './components/CustomCursor';
import Preloader from './components/Preloader';

export default function App({ scroll }) {
  const root = useRef(null);
  const { navigate, pause, resume } = scroll;
  const [introComplete, setIntroComplete] = useState(() =>
    shouldSkipIntro()
  );
  const completeIntro = useCallback(() => {
    try { window.sessionStorage.setItem('fudail-portfolio-intro-complete', '1'); } catch { /* Storage can be disabled. */ }
    setIntroComplete(true);
  }, []);
  usePageMotion(root, introComplete);

  useEffect(() => {
    if (!introComplete) return;
    const frame = requestAnimationFrame(() => {
      if (window.location.hash) navigate(window.location.hash, { history: false, immediate: true });
      ScrollTrigger.refresh();
    });
    return () => cancelAnimationFrame(frame);
  }, [introComplete, navigate]);

  return <div ref={root}>
    {!introComplete && <Preloader pause={pause} resume={resume} onComplete={completeIntro} />}
    <CustomCursor ready={introComplete} />
    <div inert={!introComplete}>
      <a className="skip-link" href="#main">Skip to content</a>
      <NavBar navigate={navigate} pause={pause} resume={resume} />
      <main id="main" tabIndex={-1}><Hero /><Projects /><About /><Skills /><Philosophy /><Services /><Contact /></main>
      <Footer />
    </div>
  </div>;
}

function shouldSkipIntro() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || hasLimitedResources()) return true;
  try { return window.sessionStorage.getItem('fudail-portfolio-intro-complete') === '1'; }
  catch { return false; }
}
