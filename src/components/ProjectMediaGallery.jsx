import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

const videoCaptions = {
  zibbo: 'A walkthrough of the Zibbo Trading Terminal chart, scanner and trade setup views.',
  raindance: ['A walkthrough of the recipient-facing Project Raindance experience.', 'A walkthrough of the private editor and publication flow.'],
  'high-grade': 'A walkthrough of service navigation and contact paths.',
  'rick-owens': 'A walkthrough of collections, the bag and the wishlist.',
  gitscout: 'A walkthrough of profile search and repository results.',
};
const variants = {
  enter: direction => ({ x: direction > 0 ? '9%' : '-9%', opacity: 0 }),
  center: { x: '0%', opacity: 1 },
  exit: direction => ({ x: direction > 0 ? '-9%' : '9%', opacity: 0 }),
};
const transition = { duration: 0.52, ease: [0.22, 1, 0.36, 1] };

function imageSource(image) {
  const src = image.path.includes('.') ? `/projects/${image.path}` : `/projects/${image.path}-1440.webp`;
  const srcSet = image.srcSet || (image.path.includes('.')
    ? `${src} ${image.width}w`
    : `/projects/${image.path}-640.webp 640w, /projects/${image.path}-960.webp 960w, /projects/${image.path}-1440.webp 1440w`);
  return { src, srcSet };
}

function getSlides(project) {
  const slides = [];
  const videos = project.videos || (project.video ? [project.video] : []);
  videos.forEach((src, index) => {
    const captions = videoCaptions[project.id];
    slides.push({ type: 'video', src, caption: Array.isArray(captions) ? captions[index] : captions || `${project.title} screen recording.` });
  });
  const galleryImages = project.galleryImages || project.caseStudy?.galleryImages;
  if (galleryImages) slides.push(...galleryImages.map(image => ({ type: 'image', image, caption: image.caption })));
  else if (project.image) slides.push({ type: 'image', image: project.image, caption: project.image.alt });
  return slides;
}

export default function ProjectMediaGallery({ project }) {
  const slides = getSlides(project);
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const viewport = useRef(null);
  const touchStart = useRef(null);
  const reduced = useReducedMotion();

  const go = useCallback((next, nextDirection) => {
    if (slides.length < 2) return;
    viewport.current?.querySelectorAll('video').forEach(video => video.pause());
    setDirection(nextDirection);
    setIndex(current => (typeof next === 'function' ? next(current) : next + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => () => viewport.current?.querySelectorAll('video').forEach(video => video.pause()), []);

  if (!slides.length) return null;
  const slide = slides[index];
  const change = delta => go(current => (current + delta + slides.length) % slides.length, delta);
  const touchEnd = event => {
    if (!touchStart.current) return;
    const dx = event.changedTouches[0].clientX - touchStart.current.x;
    const dy = event.changedTouches[0].clientY - touchStart.current.y;
    touchStart.current = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) change(dx < 0 ? 1 : -1);
  };

  return <section className="project-media-gallery section-shell" aria-labelledby={`${project.id}-media-title`}>
    <div className="project-media-heading"><p className="mono">Product experience</p><h2 id={`${project.id}-media-title`}>Inside the project.</h2></div>
    <div ref={viewport} className="project-media-viewport" tabIndex={0} role="group" aria-roledescription="carousel" aria-label={`${project.title} project media`} onKeyDown={event => {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'ArrowRight') { event.preventDefault(); change(1); }
      if (event.key === 'ArrowLeft') { event.preventDefault(); change(-1); }
    }} onTouchStart={event => { touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }; }} onTouchEnd={touchEnd}>
      <AnimatePresence initial={false} custom={direction} mode="sync">
        <motion.div key={`${slide.type}-${slide.src || slide.image.path}`} className="project-media-slide" custom={direction} variants={variants} initial={reduced ? false : 'enter'} animate="center" exit="exit" transition={reduced ? { duration: 0 } : transition}>
          <div className="project-media-frame" data-type={slide.type}>
            {slide.type === 'video' ? <video controls playsInline preload="metadata" poster={project.image?.poster || (project.image ? imageSource(project.image).src : undefined)} aria-label={`${project.title} screen recording`}><source src={slide.src} type={slide.src.endsWith('.mov') ? 'video/quicktime' : 'video/mp4'} /></video> : <img src={imageSource(slide.image).src} srcSet={imageSource(slide.image).srcSet} sizes="(max-width: 767px) 100vw, 88vw" width={slide.image.width} height={slide.image.height} alt={slide.image.alt} decoding="async" />}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
    <div className="project-media-footer">
      <p className="project-media-caption" aria-live="polite">{slide.caption}</p>
      <div className="project-media-controls"><span className="mono" aria-live="polite">{String(index + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span><button type="button" onClick={() => change(-1)} aria-label="Previous media" disabled={slides.length < 2}>←</button><button type="button" onClick={() => change(1)} aria-label="Next media" disabled={slides.length < 2}>→</button></div>
    </div>
    <div className="project-media-progress" aria-label={`Slide ${index + 1} of ${slides.length}`}>{slides.map((item, position) => <button key={item.src || item.image.path} type="button" aria-label={`Go to media ${position + 1}`} aria-current={position === index ? 'true' : undefined} onClick={() => go(position, position >= index ? 1 : -1)}><span /></button>)}</div>
  </section>;
}
