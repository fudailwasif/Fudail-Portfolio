import { useLayoutEffect } from 'react';
import { gsap, hasLimitedResources } from '../lib/motion';

export default function usePageMotion(scope, ready, pageKey = '') {
  useLayoutEffect(() => {
    if (!ready || !scope.current || hasLimitedResources()) return;
    const media = gsap.matchMedia();
    try {
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const elements = scope.current.querySelectorAll('[data-reveal], [data-split]');
        elements.forEach(element => {
          gsap.fromTo(element, { y: 18 }, { y: 0, duration: 0.7, ease: 'power2.out', scrollTrigger: { trigger: element, start: 'top 92%', once: true } });
        });
      }, scope.current);
    } catch (error) {
      media.revert();
      console.warn('Section motion unavailable; content remains visible.', error);
    }
    return () => media.revert();
  }, [scope, ready, pageKey]);
}
