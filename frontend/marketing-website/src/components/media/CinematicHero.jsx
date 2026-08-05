import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import './CinematicHero.css';

function subscribeMq(query, callback) {
  const media = window.matchMedia(query);
  media.addEventListener('change', callback);
  return () => media.removeEventListener('change', callback);
}

function useMediaQuery(query) {
  return useSyncExternalStore(
    (onStoreChange) => subscribeMq(query, onStoreChange),
    () => window.matchMedia(query).matches,
    () => false
  );
}

/**
 * Full-bleed cinematic hero with optional sliding images, video, and overlay.
 */
export default function CinematicHero({
  videoSrc,
  poster,
  slides,
  slideInterval = 5500,
  eyebrow,
  title,
  subtitle,
  children,
  compact = false,
  align = 'bottom',
  overlay = 'cinematic',
  brandTitle = false,
}) {
  const videoRef = useRef(null);
  const reduce = useReducedMotion();
  const isNarrow = useMediaQuery('(max-width: 768px)');
  const [videoFailed, setVideoFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [slideIndex, setSlideIndex] = useState(0);

  const slideList = Array.isArray(slides) && slides.length > 0 ? slides : null;
  const useSlides = Boolean(slideList);
  const useVideo = !useSlides && Boolean(videoSrc) && !reduce && !isNarrow && !videoFailed;
  const activePoster = useSlides
    ? slideList[slideIndex]?.image
    : poster || slideList?.[0]?.image;

  useEffect(() => {
    const el = videoRef.current;
    if (!el || !useVideo) return undefined;
    el.play?.().catch(() => setVideoFailed(true));
    return undefined;
  }, [useVideo, videoSrc]);

  useEffect(() => {
    if (!useSlides || reduce || slideList.length < 2) return undefined;
    const id = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideList.length);
    }, slideInterval);
    return () => window.clearInterval(id);
  }, [useSlides, reduce, slideInterval, slideList]);

  return (
    <section
      className={`nq-cine-hero nq-cine-hero--${align}${compact ? ' nq-cine-hero--compact' : ''}${loaded || !useVideo || useSlides ? ' is-ready' : ''}${useSlides ? ' nq-cine-hero--slides' : ''}`}
    >
      <div className="nq-cine-hero__stage" aria-hidden="true">
        {useSlides ? (
          <div className="nq-cine-hero__slider">
            <AnimatePresence mode="sync" initial={false}>
              <motion.div
                key={slideList[slideIndex].image}
                className="nq-cine-hero__slide"
                style={{ backgroundImage: `url(${slideList[slideIndex].image})` }}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? undefined : { opacity: 0, scale: 1.02 }}
                transition={{ duration: reduce ? 0 : 1.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </AnimatePresence>
          </div>
        ) : (
          <>
            {useVideo ? (
              <video
                ref={videoRef}
                className="nq-cine-hero__video"
                poster={poster}
                muted
                loop
                playsInline
                autoPlay
                preload="metadata"
                onLoadedData={() => setLoaded(true)}
                onError={() => setVideoFailed(true)}
              >
                <source src={videoSrc} type="video/mp4" />
              </video>
            ) : null}
            <div
              className="nq-cine-hero__poster"
              style={{ backgroundImage: activePoster ? `url(${activePoster})` : undefined }}
            />
          </>
        )}
        <div className={`nq-cine-hero__overlay nq-cine-hero__overlay--${overlay}`} />
        <div className="nq-cine-hero__grain" />
      </div>

      <div className="container nq-cine-hero__content">
        {eyebrow ? <p className="nq-cine-hero__eyebrow">{eyebrow}</p> : null}
        {brandTitle ? (
          <p className="nq-cine-hero__brand">{title}</p>
        ) : (
          <h1 className="nq-cine-hero__title">{title}</h1>
        )}
        {subtitle ? <p className="nq-cine-hero__subtitle">{subtitle}</p> : null}
        {children}
      </div>

      {useSlides && slideList.length > 1 && !reduce ? (
        <div className="nq-cine-hero__dots" role="tablist" aria-label="Hero slides">
          {slideList.map((slide, index) => (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-selected={index === slideIndex}
              aria-label={`Show slide ${index + 1}`}
              className={`nq-cine-hero__dot${index === slideIndex ? ' is-active' : ''}`}
              onClick={() => setSlideIndex(index)}
            />
          ))}
        </div>
      ) : null}
    </section>
  );
}
