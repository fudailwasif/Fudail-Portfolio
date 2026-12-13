import { useCallback, useLayoutEffect, useMemo, useRef } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger, desktopMotion, hasLimitedResources } from '../lib/motion';

export default function useScroll() {
  const engine = useRef(null);
  const locked = useRef(null);

  const to = useCallback((y, { immediate = false } = {}) => {
    const target = Math.max(0, y);
    if (engine.current) engine.current.scrollTo(target, { immediate, duration: 0.8, force: true });
    else window.scrollTo({ top: target, behavior: immediate || matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }, []);

  const refresh = useCallback(() => {
    engine.current?.resize();
    ScrollTrigger.refresh();
  }, []);

  const navigate = useCallback((hash, { history = true, immediate = false } = {}) => {
    const target = document.getElementById(hash.replace(/^#/, ''));
    if (!target) return;
    if (history && window.location.hash !== hash) window.history.pushState(null, '', hash);
    if (locked.current) return;
    const offset = hash === '#top' ? 0 : -(document.querySelector('header')?.offsetHeight || 80) - 20;
    target.focus({ preventScroll: true });
    to(target.getBoundingClientRect().top + window.scrollY + offset, { immediate });
  }, [to]);

  const pause = useCallback(() => {
    if (locked.current) return;
    engine.current?.stop();
    const { style } = document.body;
    locked.current = { y: window.scrollY, position: style.position, top: style.top, width: style.width, overflow: style.overflow };
    style.position = 'fixed';
    style.top = `-${locked.current.y}px`;
    style.width = '100%';
    style.overflow = 'hidden';
  }, []);

  const resume = useCallback(() => {
    const previous = locked.current;
    if (!previous) return;
    const { y, ...styles } = previous;
    Object.assign(document.body.style, styles);
    locked.current = null;
    window.scrollTo({ top: y, behavior: 'instant' });
    engine.current?.resize();
    engine.current?.start();
    engine.current?.scrollTo(y, { immediate: true, force: true });
  }, []);

  useLayoutEffect(() => {
    let disposed = false;
    let frame;
    const media = matchMedia(desktopMotion);
    const setup = () => {
      engine.current?.destroy();
      engine.current = null;
      if (!media.matches || hasLimitedResources()) return;
      try {
        engine.current = new Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, lerp: 0.18, wheelMultiplier: 1 });
        engine.current.on('scroll', ScrollTrigger.update);
        if (locked.current) engine.current.stop();
      } catch (error) {
        engine.current = null;
        console.warn('Smooth scrolling unavailable; using native scrolling.', error);
      }
    };
    const scheduleRefresh = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(refresh);
    };
    const click = event => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!document.getElementById(hash.slice(1))) return;
      event.preventDefault();
      navigate(hash);
    };
    const restore = () => navigate(window.location.hash || '#top', { history: false, immediate: true });
    const previousRestoration = history.scrollRestoration;
    history.scrollRestoration = 'manual';
    const observer = new ResizeObserver(scheduleRefresh);
    observer.observe(document.getElementById('root'));
    setup();
    media.addEventListener('change', setup);
    navigator.connection?.addEventListener('change', setup);
    document.addEventListener('click', click);
    window.addEventListener('popstate', restore);
    window.addEventListener('hashchange', restore);
    document.addEventListener('load', scheduleRefresh, true);
    document.addEventListener('toggle', scheduleRefresh, true);
    document.fonts.ready.then(() => { if (!disposed) scheduleRefresh(); });
    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      history.scrollRestoration = previousRestoration;
      media.removeEventListener('change', setup);
      navigator.connection?.removeEventListener('change', setup);
      document.removeEventListener('click', click);
      window.removeEventListener('popstate', restore);
      window.removeEventListener('hashchange', restore);
      document.removeEventListener('load', scheduleRefresh, true);
      document.removeEventListener('toggle', scheduleRefresh, true);
      resume();
      engine.current?.destroy();
      engine.current = null;
    };
  }, [navigate, refresh, resume]);

  return useMemo(() => ({ navigate, pause, resume, to, refresh }), [navigate, pause, resume, to, refresh]);
}
